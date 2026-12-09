"""Database access for notices. The only module that queries the notices table."""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.notices.models import Notice


def add(session: Session, *, title: str, body: str) -> Notice:
    """Insert a notice and return it with its generated id and timestamp."""
    notice = Notice(title=title, body=body)
    session.add(notice)
    session.commit()
    session.refresh(notice)
    return notice


def list_latest_first(session: Session) -> list[Notice]:
    """Return all notices, newest first."""
    statement = select(Notice).order_by(Notice.created_at.desc(), Notice.id.desc())
    return list(session.scalars(statement))
