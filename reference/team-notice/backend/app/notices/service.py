"""Business rules for notices."""

from __future__ import annotations

from sqlalchemy.orm import Session

from app.errors import InvalidInputError
from app.notices import repository
from app.notices.models import Notice
from app.notices.schemas import NoticeCreate

TITLE_MAX = 60
BODY_MAX = 500


def create_notice(session: Session, payload: NoticeCreate) -> Notice:
    """Validate and register a notice. Surrounding whitespace is not counted."""
    title = payload.title.strip()
    body = payload.body.strip()
    if not 1 <= len(title) <= TITLE_MAX:
        raise InvalidInputError(f"제목은 1~{TITLE_MAX}자로 입력하세요.")
    if not 1 <= len(body) <= BODY_MAX:
        raise InvalidInputError(f"본문은 1~{BODY_MAX}자로 입력하세요.")
    return repository.add(session, title=title, body=body)


def list_notices(session: Session) -> list[Notice]:
    """Return notices newest first."""
    return repository.list_latest_first(session)
