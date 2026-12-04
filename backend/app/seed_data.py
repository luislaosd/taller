"""Contenido base (maqueta) — mismo origen que frontend/src/data/mockContent.js"""

PLACEHOLDER = "[PLACEHOLDER]"

DEFAULT_CONTACT = {
    "phone": f"{PLACEHOLDER} +51 999 999 999",
    "email": f"{PLACEHOLDER} contacto@doshmotor.com",
    "hours": f"{PLACEHOLDER} Lun–Vie 8:00–18:00 · Sáb 8:00–13:00",
    "address": f"{PLACEHOLDER} Av. Ejemplo 123, Lima, Perú",
    "whatsappNumber": "51999999999",
    "whatsappMessage": f"{PLACEHOLDER} Hola DOSH motor, deseo información sobre sus servicios.",
    "directionsUrl": f"{PLACEHOLDER} https://maps.google.com/",
    "mapsEmbedSrc": None,
    "heroImage": "/images/mock/taller.jpg",
    "heroEyebrow": "Contáctenos",
    "heroTitle": "Estamos para atenderte",
    "heroSubtitle": "Teléfono, correo, horarios y ubicación del taller.",
}

DEFAULT_SECTIONS = {
    "home": {
        "title": "Tu vehículo en manos expertas",
        "subtitle": (
            f"{PLACEHOLDER} Taller automotriz con diagnóstico, mantenimiento y reparación. "
            "Calidad, transparencia y atención personalizada en cada servicio."
        ),
        "heroImage": "/images/mock/hero.jpg",
        "logo": "/logo_home.png",
        "logoSize": "md",
        "highlights": [
            {
                "title": "Diagnóstico preciso",
                "text": f"{PLACEHOLDER} Equipos y técnicos calificados para identificar fallas a tiempo.",
                "icon": "gauge",
            },
            {
                "title": "Repuestos de calidad",
                "text": f"{PLACEHOLDER} Trabajamos con proveedores confiables para tu tranquilidad.",
                "icon": "wrench",
            },
            {
                "title": "Atención clara",
                "text": f"{PLACEHOLDER} Te explicamos el trabajo antes de autorizar cualquier reparación.",
                "icon": "message",
            },
        ],
        "ctaLabel": "Agenda por WhatsApp",
    },
    "descripcion": {
        "title": "Descripción del taller",
        "lead": (
            f"{PLACEHOLDER} Somos un taller orientado al servicio integral del automóvil: "
            "desde mantenimiento preventivo hasta reparaciones complejas."
        ),
        "body": [
            f"{PLACEHOLDER} En DOSH motor S.A.C. combinamos experiencia técnica con procesos ordenados "
            "para que recibas tu vehículo en óptimas condiciones.",
            f"{PLACEHOLDER} Nuestro enfoque incluye revisión inicial, presupuesto transparente y "
            "seguimiento post-servicio.",
        ],
        "image": "/images/mock/taller.jpg",
        "heroImage": "/images/mock/taller.jpg",
    },
    "quienesSomos": {
        "title": "Quiénes somos",
        "lead": f"{PLACEHOLDER} Equipo apasionado por la mecánica automotriz y el trato honesto con cada cliente.",
        "values": [
            {"title": "Compromiso", "text": f"{PLACEHOLDER} Cuidamos tu vehículo como si fuera nuestro."},
            {"title": "Transparencia", "text": f"{PLACEHOLDER} Información clara en cada etapa del servicio."},
            {"title": "Mejora continua", "text": f"{PLACEHOLDER} Capacitación constante del personal técnico."},
        ],
        "teamImage": "/images/mock/equipo.jpg",
        "heroImage": "/images/mock/equipo.jpg",
    },
    "servicios": {
        "eyebrow": "Servicios",
        "title": "Lo que hacemos por tu vehículo",
        "subtitle": "Elegí el área que necesitás: mecánica o planchado y pintura.",
        "heroImage": "/images/mock/mantenimiento.jpg",
    },
    "serviceCategories": [
        {
            "id": "mecanica",
            "slug": "mecanica",
            "navLabel": "Mecánica",
            "eyebrow": "Área mecánica",
            "title": "Mecánica automotriz",
            "subtitle": (
                f"{PLACEHOLDER} Mantenimiento, frenos, diagnóstico y sistemas del vehículo."
            ),
            "heroImage": "/images/mock/mantenimiento.jpg",
            "sortOrder": 1,
        },
        {
            "id": "planchado-pintura",
            "slug": "planchado-pintura",
            "navLabel": "Planchado y pintura",
            "eyebrow": "Carrocería",
            "title": "Planchado y pintura",
            "subtitle": f"{PLACEHOLDER} Restauración estética, enderezado y acabado de pintura.",
            "heroImage": "/images/mock/taller.jpg",
            "sortOrder": 2,
        },
    ],
}

DEFAULT_MENU_TYPOGRAPHY = {
    "fontFamily": "site",
    "fontSize": "md",
}

DEFAULT_NAVIGATION_MODULES = [
    {"id": "home", "path": "/", "end": True, "navLabel": "Home", "visible": True},
    {"id": "descripcion", "path": "/descripcion", "end": False, "navLabel": "Descripción", "visible": True},
    {"id": "quienes-somos", "path": "/quienes-somos", "end": False, "navLabel": "Quiénes somos", "visible": True},
    {"id": "servicios", "path": "/servicios", "end": False, "navLabel": "Servicios", "visible": True},
    {"id": "contacto", "path": "/contacto", "end": False, "navLabel": "Contáctenos", "visible": True},
]

DEFAULT_SERVICES = [
    {
        "slug": "mantenimiento-preventivo",
        "title": f"{PLACEHOLDER} Mantenimiento preventivo",
        "excerpt": f"{PLACEHOLDER} Cambio de aceite, filtros, revisión de frenos y fluidos.",
        "body": (
            f"{PLACEHOLDER} Programa de mantenimiento según kilometraje y uso del vehículo. "
            "Incluye checklist multipunto y recomendaciones por escrito."
        ),
        "image": "/images/mock/mantenimiento.jpg",
        "sort_order": 1,
        "is_active": True,
        "category_slug": "mecanica",
    },
    {
        "slug": "frenos-y-suspension",
        "title": f"{PLACEHOLDER} Frenos y suspensión",
        "excerpt": f"{PLACEHOLDER} Pastillas, discos, amortiguadores y alineación.",
        "body": (
            f"{PLACEHOLDER} Diagnóstico de ruidos, vibraciones y desgaste. "
            "Repuestos según disponibilidad acordada con el cliente."
        ),
        "image": "/images/mock/frenos.jpg",
        "sort_order": 2,
        "is_active": True,
        "category_slug": "mecanica",
    },
    {
        "slug": "diagnostico-electronico",
        "title": f"{PLACEHOLDER} Diagnóstico electrónico",
        "excerpt": f"{PLACEHOLDER} Lectura de códigos OBD y sistemas de gestión del motor.",
        "body": (
            f"{PLACEHOLDER} Identificación de fallas en sensores, inyección y sistemas auxiliares "
            "con reporte de hallazgos."
        ),
        "image": "/images/mock/diagnostico.jpg",
        "sort_order": 3,
        "is_active": True,
        "category_slug": "mecanica",
    },
    {
        "slug": "aire-acondicionado",
        "title": f"{PLACEHOLDER} Aire acondicionado",
        "excerpt": f"{PLACEHOLDER} Recarga, detección de fugas y mantenimiento del circuito.",
        "body": f"{PLACEHOLDER} Servicio de climatización para confort y eficiencia energética del vehículo.",
        "image": "/images/mock/aire.jpg",
        "sort_order": 4,
        "is_active": True,
        "category_slug": "mecanica",
    },
    {
        "slug": "enderezado-carroceria",
        "title": f"{PLACEHOLDER} Enderezado de carrocería",
        "excerpt": f"{PLACEHOLDER} Reparación de abolladuras y alineación de paneles.",
        "body": (
            f"{PLACEHOLDER} Recuperamos la forma original de piezas afectadas por golpes leves o moderados."
        ),
        "image": "/images/mock/taller.jpg",
        "sort_order": 5,
        "is_active": True,
        "category_slug": "planchado-pintura",
    },
    {
        "slug": "pintura-automotriz",
        "title": f"{PLACEHOLDER} Pintura automotriz",
        "excerpt": f"{PLACEHOLDER} Igualación de color, barnizado y acabado en cabina.",
        "body": f"{PLACEHOLDER} Preparación de superficie, aplicación y control de calidad del acabado final.",
        "image": "/images/mock/taller.jpg",
        "sort_order": 6,
        "is_active": True,
        "category_slug": "planchado-pintura",
    },
]
