"""Application factory. Each domain adds its router here.

Run with: uv run uvicorn --factory app.main:create_app --port 8000
"""

from __future__ import annotations

from fastapi import FastAPI
from sqlalchemy.orm import sessionmaker

from app.db import Base, create_db_engine, database_url
from app.errors import register_error_handlers
from app.health.routes import router as health_router
from app.notices.routes import router as notices_router


def create_app(db_url: str | None = None) -> FastAPI:
    """Create the API with its database, error handlers, and routers."""
    app = FastAPI(title="Team Notice API", version="0.1.0")
    engine = create_db_engine(db_url or database_url())
    Base.metadata.create_all(engine)
    app.state.session_factory = sessionmaker(bind=engine, expire_on_commit=False)

    register_error_handlers(app)
    app.include_router(health_router)
    app.include_router(notices_router)
    return app
