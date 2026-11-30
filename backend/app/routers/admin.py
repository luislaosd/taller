from fastapi import APIRouter, Depends, File, HTTPException, Query, UploadFile, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import AdminUser, Service, ServiceSlugAlias, SiteContent
from app.services.service_slug import apply_service_slug_change, ensure_slug_available_for_create
from app.schemas.content import ContactUpdate, NavigationUpdate, SectionPatch, ServiceCreate, ServiceUpdate
from app.services.navigation import (
    get_menu_typography,
    get_navigation_modules,
    normalize_menu_typography,
    normalize_navigation_modules,
)
from app.services.content_service import get_site_content, service_to_dict
from app.utils.deps import get_current_admin
from app.utils.storage import resolve_media_url, upload_image

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/content")
def read_admin_content(db: Session = Depends(get_db), _admin: AdminUser = Depends(get_current_admin)):
    return get_site_content(db, resolve_images=False)


@router.put("/navigation")
def update_navigation(
    body: NavigationUpdate,
    db: Session = Depends(get_db),
    _admin: AdminUser = Depends(get_current_admin),
):
    normalized = normalize_navigation_modules([m.model_dump() for m in body.modules])
    if not any(m["visible"] for m in normalized):
        raise HTTPException(status_code=400, detail="Debe quedar al menos un módulo visible")
    typography = normalize_menu_typography(
        body.menuTypography.model_dump() if body.menuTypography else None
    )
    row = db.query(SiteContent).filter(SiteContent.key == "navigation").first()
    payload = {"modules": normalized, "menuTypography": typography}
    if not row:
        row = SiteContent(key="navigation", data=payload)
        db.add(row)
    else:
        row.data = payload
    db.commit()
    return {"modules": normalized, "menuTypography": typography}


@router.put("/contact")
def update_contact(
    body: ContactUpdate,
    db: Session = Depends(get_db),
    _admin: AdminUser = Depends(get_current_admin),
):
    row = db.query(SiteContent).filter(SiteContent.key == "contact").first()
    if not row:
        raise HTTPException(status_code=404, detail="Contacto no inicializado")
    data = dict(row.data)
    for key, value in body.model_dump(exclude_unset=True).items():
        if value is not None:
            data[key] = value
    row.data = data
    db.commit()
    return data


@router.put("/sections/{section_key}")
def update_section(
    section_key: str,
    body: SectionPatch,
    db: Session = Depends(get_db),
    _admin: AdminUser = Depends(get_current_admin),
):
    allowed = {"home", "descripcion", "quienesSomos", "servicios", "serviceCategories"}
    if section_key not in allowed:
        raise HTTPException(status_code=400, detail="Sección no válida")
    row = db.query(SiteContent).filter(SiteContent.key == "sections").first()
    if not row:
        raise HTTPException(status_code=404, detail="Secciones no inicializadas")
    sections = dict(row.data)
    sections[section_key] = body.data
    row.data = sections
    db.commit()
    return sections[section_key]


@router.post("/services", status_code=201)
def create_service(
    body: ServiceCreate,
    db: Session = Depends(get_db),
    _admin: AdminUser = Depends(get_current_admin),
):
    ensure_slug_available_for_create(db, body.slug)
    row = Service(
        slug=body.slug,
        title=body.title,
        excerpt=body.excerpt,
        body=body.body,
        image=body.image,
        sort_order=body.sort_order,
        is_active=body.is_active,
        category_slug=body.category_slug,
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return service_to_dict(row, resolve_images=False)


@router.put("/services/{service_id}")
def update_service(
    service_id: int,
    body: ServiceUpdate,
    db: Session = Depends(get_db),
    _admin: AdminUser = Depends(get_current_admin),
):
    row = db.query(Service).filter(Service.id == service_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    payload = body.model_dump(exclude_unset=True)
    new_slug = payload.pop("slug", None)
    if new_slug is not None:
        apply_service_slug_change(db, row, new_slug)
    field_map = {
        "sortOrder": "sort_order",
        "isActive": "is_active",
        "categorySlug": "category_slug",
    }
    for key, value in payload.items():
        attr = field_map.get(key, key)
        setattr(row, attr, value)
    db.commit()
    db.refresh(row)
    return service_to_dict(row, resolve_images=False)


@router.delete("/services/{service_id}", status_code=204)
def delete_service(
    service_id: int,
    db: Session = Depends(get_db),
    _admin: AdminUser = Depends(get_current_admin),
):
    row = db.query(Service).filter(Service.id == service_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    db.query(ServiceSlugAlias).filter(ServiceSlugAlias.service_id == service_id).delete(
        synchronize_session=False
    )
    db.delete(row)
    db.commit()


@router.post("/upload-image")
async def admin_upload_image(
    file: UploadFile = File(...),
    folder: str = Query("media", pattern=r"^[a-z][a-z0-9_-]{0,31}$"),
    _admin: AdminUser = Depends(get_current_admin),
):
    content = await file.read()
    path = upload_image(
        content,
        file.filename or "image.jpg",
        file.content_type or "image/jpeg",
        folder=folder,
    )
    return {"path": path, "url": resolve_media_url(path) or path}
