"""CSV row contracts (snake_case, as in data/) and API responses (camelCase)."""

from __future__ import annotations

import datetime as dt
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel

Tier = Literal["premium", "standard", "economy"]
Permission = Literal["read", "write", "admin"]
Approval = Literal["approved", "pending", "revoked"]
Risk = Literal["high", "medium", "low"]
BudgetStatus = Literal["ok", "warn", "alert"]


class SourceRow(BaseModel):
    model_config = ConfigDict(protected_namespaces=(), str_strip_whitespace=True)


class DepartmentRow(SourceRow):
    department_id: str = Field(min_length=1)
    department_name: str = Field(min_length=1)
    headcount: int = Field(ge=0)
    monthly_budget_usd: float = Field(ge=0)


class ModelRow(SourceRow):
    model_id: str = Field(min_length=1)
    model_name: str = Field(min_length=1)
    tier: Tier


class AgentRow(SourceRow):
    agent_id: str = Field(min_length=1)
    agent_name: str = Field(min_length=1)
    department_id: str = Field(min_length=1)
    owner: str
    primary_model: str
    permission_level: Permission
    scopes: str
    approval_status: Approval
    last_reviewed: dt.date


class UsageRow(SourceRow):
    date: dt.date
    agent_id: str = Field(min_length=1)
    department_id: str = Field(min_length=1)
    model_id: str = Field(min_length=1)
    requests: int = Field(ge=0)
    input_tokens: int = Field(ge=0)
    output_tokens: int = Field(ge=0)
    cost_usd: float = Field(ge=0)
    errors: int = Field(ge=0)
    throttled: int = Field(ge=0)


class ActiveUsersRow(SourceRow):
    date: dt.date
    department_id: str = Field(min_length=1)
    active_users: int = Field(ge=0)


class CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True, protected_namespaces=())


class OptionRead(CamelModel):
    id: str
    name: str


class ModelOptionRead(OptionRead):
    tier: Tier


class FiltersRead(CamelModel):
    departments: list[OptionRead]
    models: list[ModelOptionRead]
    periods: list[int]
    data_start: dt.date | None
    data_end: dt.date | None


class PeriodRead(CamelModel):
    days: int
    start: dt.date
    end: dt.date
    previous_start: dt.date
    previous_end: dt.date


class TotalsRead(CamelModel):
    requests: int
    total_tokens: int
    cost_usd: float
    error_rate: float | None
    throttle_rate: float | None
    avg_daily_active_users: float | None


class SummaryRead(CamelModel):
    current: TotalsRead
    previous: TotalsRead


class DayRead(CamelModel):
    date: dt.date
    tokens_by_model: dict[str, int]
    total_tokens: int
    cost_usd: float
    active_users: int | None
    requests: int
    error_rate: float | None
    throttle_rate: float | None
    error_breached: bool
    throttle_breached: bool


class ModelUsageRead(CamelModel):
    id: str
    name: str
    tier: Tier
    requests: int
    tokens: int
    cost_usd: float
    token_share: float
    cost_share: float


class DepartmentUsageRead(CamelModel):
    id: str
    name: str
    headcount: int
    cost_usd: float
    budget_usd: float
    budget_ratio: float | None
    status: BudgetStatus
    avg_daily_active_users: float | None


class AgentRead(CamelModel):
    id: str
    name: str
    department_id: str
    department_name: str
    owner: str
    primary_model: str
    permission_level: Permission
    scopes: list[str]
    approval_status: Approval
    last_reviewed: dt.date
    days_since_review: int
    tokens: int
    risk: Risk
    risk_reasons: list[str]


class ThresholdsRead(CamelModel):
    error_rate: float
    throttle_rate: float
    budget_warn: float
    budget_alert: float
    stale_review_days: int


class DashboardRead(CamelModel):
    period: PeriodRead | None
    department: OptionRead | None
    thresholds: ThresholdsRead
    summary: SummaryRead | None
    daily: list[DayRead]
    models: list[ModelUsageRead]
    departments: list[DepartmentUsageRead]
    agents: list[AgentRead]
