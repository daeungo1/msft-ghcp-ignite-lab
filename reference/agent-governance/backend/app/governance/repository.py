"""Database access for governance data. Aggregation happens in SQL; rules live in service.py."""

from __future__ import annotations

import datetime as dt
from dataclasses import dataclass

from sqlalchemy import Select, delete, func, insert, select
from sqlalchemy.orm import Session

from app.governance.models import ActiveUsersDaily, Agent, AiModel, Department, UsageDaily
from app.governance.schemas import ActiveUsersRow, AgentRow, DepartmentRow, ModelRow, UsageRow


@dataclass(frozen=True)
class UsageTotals:
    requests: int = 0
    tokens: int = 0
    cost_usd: float = 0.0
    errors: int = 0
    throttled: int = 0


def replace_all(
    session: Session,
    departments: list[DepartmentRow],
    models: list[ModelRow],
    agents: list[AgentRow],
    usage: list[UsageRow],
    active_users: list[ActiveUsersRow],
) -> None:
    """Replace every governance table with the rows read from the source files."""
    for table in (UsageDaily, ActiveUsersDaily, Agent, AiModel, Department):
        session.execute(delete(table))
    session.add_all(
        Department(id=row.department_id, name=row.department_name, headcount=row.headcount, monthly_budget_usd=row.monthly_budget_usd)
        for row in departments
    )
    session.add_all(AiModel(id=row.model_id, name=row.model_name, tier=row.tier, position=index) for index, row in enumerate(models))
    session.add_all(
        Agent(
            id=row.agent_id,
            name=row.agent_name,
            department_id=row.department_id,
            owner=row.owner,
            primary_model=row.primary_model,
            permission_level=row.permission_level,
            scopes=row.scopes,
            approval_status=row.approval_status,
            last_reviewed=row.last_reviewed,
        )
        for row in agents
    )
    session.flush()
    if usage:
        session.execute(insert(UsageDaily), [row.model_dump() for row in usage])
    if active_users:
        session.execute(insert(ActiveUsersDaily), [row.model_dump() for row in active_users])
    session.commit()


def list_departments(session: Session) -> list[Department]:
    return list(session.scalars(select(Department).order_by(Department.name)))


def get_department(session: Session, department_id: str) -> Department | None:
    return session.get(Department, department_id)


def list_models(session: Session) -> list[AiModel]:
    return list(session.scalars(select(AiModel).order_by(AiModel.position)))


def list_agents(session: Session, department_id: str | None) -> list[Agent]:
    query = select(Agent).order_by(Agent.id)
    if department_id is not None:
        query = query.where(Agent.department_id == department_id)
    return list(session.scalars(query))


def usage_date_range(session: Session) -> tuple[dt.date | None, dt.date | None]:
    first, last = session.execute(select(func.min(UsageDaily.date), func.max(UsageDaily.date))).one()
    return first, last


def _in_window(query: Select, start: dt.date, end: dt.date, department_id: str | None) -> Select:
    query = query.where(UsageDaily.date >= start, UsageDaily.date <= end)
    if department_id is not None:
        query = query.where(UsageDaily.department_id == department_id)
    return query


_TOTALS = (
    func.coalesce(func.sum(UsageDaily.requests), 0),
    func.coalesce(func.sum(UsageDaily.input_tokens + UsageDaily.output_tokens), 0),
    func.coalesce(func.sum(UsageDaily.cost_usd), 0.0),
    func.coalesce(func.sum(UsageDaily.errors), 0),
    func.coalesce(func.sum(UsageDaily.throttled), 0),
)


def usage_totals(session: Session, start: dt.date, end: dt.date, department_id: str | None) -> UsageTotals:
    row = session.execute(_in_window(select(*_TOTALS), start, end, department_id)).one()
    return UsageTotals(int(row[0]), int(row[1]), float(row[2]), int(row[3]), int(row[4]))


def usage_by_day_and_model(session: Session, start: dt.date, end: dt.date, department_id: str | None) -> list[tuple[dt.date, str, UsageTotals]]:
    query = _in_window(select(UsageDaily.date, UsageDaily.model_id, *_TOTALS), start, end, department_id)
    rows = session.execute(query.group_by(UsageDaily.date, UsageDaily.model_id).order_by(UsageDaily.date)).all()
    return [(row[0], row[1], UsageTotals(int(row[2]), int(row[3]), float(row[4]), int(row[5]), int(row[6]))) for row in rows]


def usage_by_model(session: Session, start: dt.date, end: dt.date, department_id: str | None) -> dict[str, UsageTotals]:
    query = _in_window(select(UsageDaily.model_id, *_TOTALS), start, end, department_id).group_by(UsageDaily.model_id)
    return {row[0]: UsageTotals(int(row[1]), int(row[2]), float(row[3]), int(row[4]), int(row[5])) for row in session.execute(query)}


def usage_by_department(session: Session, start: dt.date, end: dt.date, department_id: str | None) -> dict[str, UsageTotals]:
    query = _in_window(select(UsageDaily.department_id, *_TOTALS), start, end, department_id).group_by(UsageDaily.department_id)
    return {row[0]: UsageTotals(int(row[1]), int(row[2]), float(row[3]), int(row[4]), int(row[5])) for row in session.execute(query)}


def tokens_by_agent(session: Session, start: dt.date, end: dt.date, department_id: str | None) -> dict[str, int]:
    query = _in_window(select(UsageDaily.agent_id, _TOTALS[1]), start, end, department_id).group_by(UsageDaily.agent_id)
    return {row[0]: int(row[1]) for row in session.execute(query)}


def active_users_by_day(session: Session, start: dt.date, end: dt.date, department_id: str | None) -> dict[dt.date, int]:
    query = select(ActiveUsersDaily.date, func.sum(ActiveUsersDaily.active_users)).where(
        ActiveUsersDaily.date >= start, ActiveUsersDaily.date <= end
    )
    if department_id is not None:
        query = query.where(ActiveUsersDaily.department_id == department_id)
    return {row[0]: int(row[1]) for row in session.execute(query.group_by(ActiveUsersDaily.date))}


def active_users_by_department(session: Session, start: dt.date, end: dt.date) -> dict[str, int]:
    query = (
        select(ActiveUsersDaily.department_id, func.sum(ActiveUsersDaily.active_users))
        .where(ActiveUsersDaily.date >= start, ActiveUsersDaily.date <= end)
        .group_by(ActiveUsersDaily.department_id)
    )
    return {row[0]: int(row[1]) for row in session.execute(query)}
