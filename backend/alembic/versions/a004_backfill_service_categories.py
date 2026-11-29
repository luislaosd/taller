"""backfill service category_slug for existing rows

Revision ID: a004
Revises: a003
Create Date: 2026-11-29

"""
from typing import Sequence, Union

from alembic import op

revision: str = "a004"
down_revision: Union[str, None] = "a003"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

SCHEMA = "taller"

PLANCHADO_SLUGS = (
    "tratamiento-de-pintura",
    "undercoating-proteccion-de-bajos",
    "tratamiento-de-cueros",
    "pulido-de-faros",
    "lavado-de-salon",
    "zincado-de-tubo-de-escape",
    "tratamiento-de-aros",
    "cambio-de-cielo-raso",
    "desmontaje-y-montaje-de-lunas",
    "polarizado-de-lunas",
)


def upgrade() -> None:
  quoted = ", ".join(f"'{s}'" for s in PLANCHADO_SLUGS)
  op.execute(
    f"UPDATE {SCHEMA}.services SET category_slug = 'planchado-pintura' WHERE slug IN ({quoted})",
  )


def downgrade() -> None:
    op.execute(f"UPDATE {SCHEMA}.services SET category_slug = 'mecanica'")