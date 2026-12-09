"""Request and response DTOs for notices. Length rules live in the service."""

from __future__ import annotations

from datetime import UTC, datetime

from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel

from app.notices.models import Notice


class NoticeCreate(BaseModel):
    """Payload for registering a notice."""

    title: str
    body: str


class NoticeRead(BaseModel):
    """Notice as returned by the API (camelCase fields)."""

    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)

    id: int
    title: str
    body: str
    created_at: datetime

    @classmethod
    def from_model(cls, notice: Notice) -> NoticeRead:
        """Convert an ORM notice, treating naive SQLite timestamps as UTC."""
        created_at = notice.created_at
        if created_at.tzinfo is None:
            created_at = created_at.replace(tzinfo=UTC)
        return cls(id=notice.id, title=notice.title, body=notice.body, created_at=created_at)
