"""ORM tables loaded from the CSV source files in data/."""

from __future__ import annotations

import datetime as dt

from sqlalchemy import Date, Float, Integer, String
from sqlalchemy.orm import Mapped, mapped_column

from app.db import Base


class Department(Base):
    __tablename__ = "departments"

    id: Mapped[str] = mapped_column(String(40), primary_key=True)
    name: Mapped[str] = mapped_column(String(80))
    headcount: Mapped[int] = mapped_column(Integer)
    monthly_budget_usd: Mapped[float] = mapped_column(Float)


class AiModel(Base):
    __tablename__ = "ai_models"

    id: Mapped[str] = mapped_column(String(60), primary_key=True)
    name: Mapped[str] = mapped_column(String(80))
    tier: Mapped[str] = mapped_column(String(20))
    position: Mapped[int] = mapped_column(Integer)


class Agent(Base):
    __tablename__ = "agents"

    id: Mapped[str] = mapped_column(String(40), primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    department_id: Mapped[str] = mapped_column(String(40), index=True)
    owner: Mapped[str] = mapped_column(String(80))
    primary_model: Mapped[str] = mapped_column(String(60))
    permission_level: Mapped[str] = mapped_column(String(20))
    scopes: Mapped[str] = mapped_column(String(400))
    approval_status: Mapped[str] = mapped_column(String(20))
    last_reviewed: Mapped[dt.date] = mapped_column(Date)


class UsageDaily(Base):
    __tablename__ = "usage_daily"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    date: Mapped[dt.date] = mapped_column(Date, index=True)
    agent_id: Mapped[str] = mapped_column(String(40), index=True)
    department_id: Mapped[str] = mapped_column(String(40), index=True)
    model_id: Mapped[str] = mapped_column(String(60))
    requests: Mapped[int] = mapped_column(Integer)
    input_tokens: Mapped[int] = mapped_column(Integer)
    output_tokens: Mapped[int] = mapped_column(Integer)
    cost_usd: Mapped[float] = mapped_column(Float)
    errors: Mapped[int] = mapped_column(Integer)
    throttled: Mapped[int] = mapped_column(Integer)


class ActiveUsersDaily(Base):
    __tablename__ = "active_users_daily"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    date: Mapped[dt.date] = mapped_column(Date, index=True)
    department_id: Mapped[str] = mapped_column(String(40), index=True)
    active_users: Mapped[int] = mapped_column(Integer)
