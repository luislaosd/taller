from __future__ import annotations

from sqlalchemy.orm import Session

from app.models import SiteContent
from app.seed_data import DEFAULT_MENU_TYPOGRAPHY, DEFAULT_NAVIGATION_MODULES

MENU_FONT_IDS = {
    "site",
    "inter",
    "roboto",
    "montserrat",
    "oswald",
    "barlow",
    "nunito-sans",
    "work-sans",
}
MENU_SIZE_IDS = {"sm", "md", "lg", "xl"}


def normalize_navigation_modules(modules: list | None) -> list[dict]:
    """Merge saved module data with defaults; order follows the saved list."""
    defaults_by_id = {m["id"]: m for m in DEFAULT_NAVIGATION_MODULES}
    default_order = [m["id"] for m in DEFAULT_NAVIGATION_MODULES]
    incoming = [m for m in (modules or []) if isinstance(m, dict) and m.get("id") in defaults_by_id]

    if not incoming:
        return [dict(m) for m in DEFAULT_NAVIGATION_MODULES]

    saved_by_id: dict[str, dict] = {}
    order_ids: list[str] = []
    for item in incoming:
        mid = item["id"]
        saved_by_id[mid] = item
        if mid not in order_ids:
            order_ids.append(mid)
    for mid in default_order:
        if mid not in order_ids:
            order_ids.append(mid)

    out: list[dict] = []
    for mid in order_ids:
        defaults = defaults_by_id[mid]
        patch = saved_by_id.get(mid, {})
        label = str(patch.get("navLabel") or defaults["navLabel"]).strip() or defaults["navLabel"]
        out.append(
            {
                **defaults,
                "navLabel": label,
                "visible": patch.get("visible") is not False,
            }
        )
    return out


def normalize_menu_typography(raw: dict | None) -> dict:
    base = dict(DEFAULT_MENU_TYPOGRAPHY)
    if not raw or not isinstance(raw, dict):
        return base
    font = raw.get("fontFamily", base["fontFamily"])
    size = raw.get("fontSize", base["fontSize"])
    return {
        "fontFamily": font if font in MENU_FONT_IDS else base["fontFamily"],
        "fontSize": size if size in MENU_SIZE_IDS else base["fontSize"],
    }


def _navigation_raw(db: Session) -> dict:
    row = db.query(SiteContent).filter(SiteContent.key == "navigation").first()
    return row.data if row and isinstance(row.data, dict) else {}


def get_navigation_modules(db: Session) -> list[dict]:
    return normalize_navigation_modules(_navigation_raw(db).get("modules"))


def get_menu_typography(db: Session) -> dict:
    return normalize_menu_typography(_navigation_raw(db).get("menuTypography"))