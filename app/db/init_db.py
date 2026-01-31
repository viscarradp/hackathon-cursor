from __future__ import annotations

from sqlalchemy.exc import SQLAlchemyError

from app.core.config import settings
from app.db.base import metadata
from app.db.session import engine


def create_db_and_tables() -> None:
    """
    Crea las tablas (SQLModel.metadata) si no existen.

    En MVP es útil para desarrollo; en producción se recomienda migraciones (Alembic).
    """
    if not settings.create_db_and_tables:
        return

    try:
        metadata.create_all(engine)
    except SQLAlchemyError as exc:
        # No rompas el servidor en dev por DB caída; los endpoints DB fallarán con detalle.
        # Si prefieres fail-fast, quita este try/except.
        print(f"[init_db] No se pudieron crear tablas: {exc}")

