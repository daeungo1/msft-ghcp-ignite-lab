"""Governance rules: periods, thresholds, budget status, and agent risk."""

from __future__ import annotations

import datetime as dt
from pathlib import Path

from sqlalchemy.orm import Session

from app.errors import InvalidInputError, NotFoundError
from app.governance import repository
from app.governance.models import Agent
from app.governance.repository import UsageTotals
from app.governance.schemas import (
    ActiveUsersRow,
    AgentRead,
    AgentRow,
    DashboardRead,
    DayRead,
    DepartmentRow,
    DepartmentUsageRead,
    FiltersRead,
    ModelOptionRead,
    ModelRow,
    ModelUsageRead,
    OptionRead,
    PeriodRead,
    SummaryRead,
    ThresholdsRead,
    TotalsRead,
    UsageRow,
)
from app.ingest import read_csv

PERIODS = (7, 14, 30)
ERROR_RATE_LIMIT = 0.02
THROTTLE_RATE_LIMIT = 0.05
BUDGET_WARN = 0.9
BUDGET_ALERT = 1.0
STALE_REVIEW_DAYS = 90
BUDGET_MONTH_DAYS = 30

THRESHOLDS = ThresholdsRead(
    error_rate=ERROR_RATE_LIMIT,
    throttle_rate=THROTTLE_RATE_LIMIT,
    budget_warn=BUDGET_WARN,
    budget_alert=BUDGET_ALERT,
    stale_review_days=STALE_REVIEW_DAYS,
)
RISK_ORDER = {"high": 0, "medium": 1, "low": 2}


def load_source_data(session: Session, data_dir: Path) -> None:
    """Read the five CSV files and replace the database copy (the CSV files are the source of truth)."""
    repository.replace_all(
        session,
        departments=read_csv(data_dir / "departments.csv", DepartmentRow),
        models=read_csv(data_dir / "models.csv", ModelRow),
        agents=read_csv(data_dir / "agents.csv", AgentRow),
        usage=read_csv(data_dir / "usage_daily.csv", UsageRow),
        active_users=read_csv(data_dir / "active_users_daily.csv", ActiveUsersRow),
    )


def get_filters(session: Session) -> FiltersRead:
    first, last = repository.usage_date_range(session)
    return FiltersRead(
        departments=[OptionRead(id=item.id, name=item.name) for item in repository.list_departments(session)],
        models=[ModelOptionRead(id=item.id, name=item.name, tier=item.tier) for item in repository.list_models(session)],
        periods=list(PERIODS),
        data_start=first,
        data_end=last,
    )


def _period(days: int, end: dt.date) -> PeriodRead:
    start = end - dt.timedelta(days=days - 1)
    previous_end = start - dt.timedelta(days=1)
    return PeriodRead(days=days, start=start, end=end, previous_start=previous_end - dt.timedelta(days=days - 1), previous_end=previous_end)


def _rate(part: int, whole: int) -> float | None:
    return part / whole if whole > 0 else None


def _totals(session: Session, start: dt.date, end: dt.date, days: int, department_id: str | None) -> TotalsRead:
    usage = repository.usage_totals(session, start, end, department_id)
    active = repository.active_users_by_day(session, start, end, department_id)
    return TotalsRead(
        requests=usage.requests,
        total_tokens=usage.tokens,
        cost_usd=round(usage.cost_usd, 2),
        error_rate=_rate(usage.errors, usage.requests),
        throttle_rate=_rate(usage.throttled, usage.requests),
        avg_daily_active_users=round(sum(active.values()) / days, 1) if active else None,
    )


def budget_status(ratio: float | None) -> str:
    if ratio is None:
        return "ok"
    if ratio > BUDGET_ALERT:
        return "alert"
    if ratio > BUDGET_WARN:
        return "warn"
    return "ok"


def agent_risk(agent: Agent, tokens: int, as_of: dt.date) -> tuple[str, list[str], int]:
    """Risk level, reasons, and days since the last review, as of the period end."""
    days_since_review = (as_of - agent.last_reviewed).days
    high: list[str] = []
    medium: list[str] = []
    if agent.permission_level == "admin" and agent.approval_status == "pending":
        high.append("승인되지 않은 admin 권한")
    if agent.approval_status == "revoked" and tokens > 0:
        high.append("회수됐지만 기간 안에 사용됨")
    if agent.approval_status == "pending" and agent.permission_level != "admin":
        medium.append("승인 대기")
    if agent.approval_status != "revoked" and days_since_review > STALE_REVIEW_DAYS:
        medium.append(f"{days_since_review}일 동안 검토 안 됨")
    level = "high" if high else "medium" if medium else "low"
    return level, high + medium, days_since_review


def get_dashboard(session: Session, days: int, department_id: str | None) -> DashboardRead:
    if days not in PERIODS:
        raise InvalidInputError("기간은 7일, 14일, 30일 중 하나여야 합니다.")
    department = None
    if department_id is not None:
        found = repository.get_department(session, department_id)
        if found is None:
            raise NotFoundError(f"부서를 찾을 수 없습니다: {department_id}")
        department = OptionRead(id=found.id, name=found.name)

    _, last = repository.usage_date_range(session)
    if last is None:
        return DashboardRead(
            period=None, department=department, thresholds=THRESHOLDS, summary=None, daily=[], models=[], departments=[], agents=[]
        )

    period = _period(days, last)
    start, end = period.start, period.end
    summary = SummaryRead(
        current=_totals(session, start, end, days, department_id),
        previous=_totals(session, period.previous_start, period.previous_end, days, department_id),
    )
    return DashboardRead(
        period=period,
        department=department,
        thresholds=THRESHOLDS,
        summary=summary,
        daily=_daily(session, start, end, department_id),
        models=_models(session, start, end, department_id),
        departments=_departments(session, start, end, days, department_id),
        agents=_agents(session, start, end, department_id),
    )


def _daily(session: Session, start: dt.date, end: dt.date, department_id: str | None) -> list[DayRead]:
    by_day: dict[dt.date, dict[str, UsageTotals]] = {}
    for day, model_id, totals in repository.usage_by_day_and_model(session, start, end, department_id):
        by_day.setdefault(day, {})[model_id] = totals
    active = repository.active_users_by_day(session, start, end, department_id)
    result: list[DayRead] = []
    day = start
    while day <= end:
        models = by_day.get(day, {})
        requests = sum(item.requests for item in models.values())
        error_rate = _rate(sum(item.errors for item in models.values()), requests)
        throttle_rate = _rate(sum(item.throttled for item in models.values()), requests)
        result.append(
            DayRead(
                date=day,
                tokens_by_model={model_id: item.tokens for model_id, item in models.items()},
                total_tokens=sum(item.tokens for item in models.values()),
                cost_usd=round(sum(item.cost_usd for item in models.values()), 2),
                active_users=active.get(day),
                requests=requests,
                error_rate=error_rate,
                throttle_rate=throttle_rate,
                error_breached=error_rate is not None and error_rate > ERROR_RATE_LIMIT,
                throttle_breached=throttle_rate is not None and throttle_rate > THROTTLE_RATE_LIMIT,
            )
        )
        day += dt.timedelta(days=1)
    return result


def _models(session: Session, start: dt.date, end: dt.date, department_id: str | None) -> list[ModelUsageRead]:
    usage = repository.usage_by_model(session, start, end, department_id)
    total_tokens = sum(item.tokens for item in usage.values())
    total_cost = sum(item.cost_usd for item in usage.values())
    rows = [
        ModelUsageRead(
            id=model.id,
            name=model.name,
            tier=model.tier,
            requests=usage[model.id].requests,
            tokens=usage[model.id].tokens,
            cost_usd=round(usage[model.id].cost_usd, 2),
            token_share=usage[model.id].tokens / total_tokens if total_tokens else 0.0,
            cost_share=usage[model.id].cost_usd / total_cost if total_cost else 0.0,
        )
        for model in repository.list_models(session)
        if model.id in usage
    ]
    return sorted(rows, key=lambda row: row.tokens, reverse=True)


def _departments(session: Session, start: dt.date, end: dt.date, days: int, department_id: str | None) -> list[DepartmentUsageRead]:
    usage = repository.usage_by_department(session, start, end, department_id)
    active = repository.active_users_by_department(session, start, end)
    rows: list[DepartmentUsageRead] = []
    for item in repository.list_departments(session):
        if department_id is not None and item.id != department_id:
            continue
        cost = usage.get(item.id, UsageTotals()).cost_usd
        budget = item.monthly_budget_usd * days / BUDGET_MONTH_DAYS
        ratio = cost / budget if budget > 0 else None
        rows.append(
            DepartmentUsageRead(
                id=item.id,
                name=item.name,
                headcount=item.headcount,
                cost_usd=round(cost, 2),
                budget_usd=round(budget, 2),
                budget_ratio=ratio,
                status=budget_status(ratio),
                avg_daily_active_users=round(active[item.id] / days, 1) if item.id in active else None,
            )
        )
    return sorted(rows, key=lambda row: row.cost_usd, reverse=True)


def _agents(session: Session, start: dt.date, end: dt.date, department_id: str | None) -> list[AgentRead]:
    tokens = repository.tokens_by_agent(session, start, end, department_id)
    names = {item.id: item.name for item in repository.list_departments(session)}
    rows: list[AgentRead] = []
    for agent in repository.list_agents(session, department_id):
        used = tokens.get(agent.id, 0)
        risk, reasons, days_since_review = agent_risk(agent, used, end)
        rows.append(
            AgentRead(
                id=agent.id,
                name=agent.name,
                department_id=agent.department_id,
                department_name=names.get(agent.department_id, agent.department_id),
                owner=agent.owner,
                primary_model=agent.primary_model,
                permission_level=agent.permission_level,
                scopes=[scope for scope in agent.scopes.split(";") if scope],
                approval_status=agent.approval_status,
                last_reviewed=agent.last_reviewed,
                days_since_review=days_since_review,
                tokens=used,
                risk=risk,
                risk_reasons=reasons,
            )
        )
    return sorted(rows, key=lambda row: (RISK_ORDER[row.risk], -row.tokens, row.id))
