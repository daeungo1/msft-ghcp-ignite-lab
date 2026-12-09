"""HTTP routes for the governance dashboard. Translation only; rules live in service.py."""

from __future__ import annotations

from collections.abc import Iterator

from fastapi import APIRouter, Depends, Query, Request
from sqlalchemy.orm import Session

from app.db import get_session
from app.errors import DataFileError
from app.governance import service
from app.governance.schemas import DashboardRead, FiltersRead

router = APIRouter(prefix="/api/governance", tags=["governance"])


def loaded_session(request: Request, session: Session = Depends(get_session)) -> Iterator[Session]:
    """A session, or the data-file error recorded at startup."""
    error: str | None = getattr(request.app.state, "data_error", None)
    if error:
        raise DataFileError(error)
    yield session


@router.get("/filters", response_model=FiltersRead)
def read_filters(session: Session = Depends(loaded_session)) -> FiltersRead:
    """Departments, models, periods, and the data date range for the template bar."""
    return service.get_filters(session)


@router.get("/dashboard", response_model=DashboardRead)
def read_dashboard(
    days: int = Query(30, description="7, 14, or 30"),
    department: str | None = Query(None, description="department_id; omit or 'all' for every department"),
    session: Session = Depends(loaded_session),
) -> DashboardRead:
    """Every widget's data for one period and department."""
    department_id = None if department in (None, "", "all") else department
    return service.get_dashboard(session, days, department_id)
