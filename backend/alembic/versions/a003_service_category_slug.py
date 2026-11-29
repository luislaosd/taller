"""service category_slug column

Revision ID: a003
Revises: a002
Create Date: 2026-11-29

"""
from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "a003"
down_revision: Union[str, None] = "a002"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

SCHEMA = "taller"


def upgrade() -> None:
    op.add_column(
        "services",
        sa.Column("category_slug", sa.String(length=64), server_default="mecanica", nullable=False),
        schema=SCHEMA,
    )


def downgrade() -> None:
    op.drop_column("services", "category_slug", schema=SCHEMA)