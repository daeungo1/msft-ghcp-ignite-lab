"""HTTP routes for notices."""

from typing import Annotated

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db import get_session
from app.notices import service
from app.notices.schemas import NoticeCreate, NoticeRead

router = APIRouter(prefix="/api/notices", tags=["notices"])

SessionDep = Annotated[Session, Depends(get_session)]


@router.get("", response_model=list[NoticeRead])
def read_notices(session: SessionDep) -> list[NoticeRead]:
    """List notices, newest first."""
    return [NoticeRead.from_model(notice) for notice in service.list_notices(session)]


@router.post("", response_model=NoticeRead, status_code=201)
def create_notice(payload: NoticeCreate, session: SessionDep) -> NoticeRead:
    """Register a notice."""
    return NoticeRead.from_model(service.create_notice(session, payload))
