/**
 * Contenido de maqueta — placeholders hasta datos del cliente.
 * Prefijo [PLACEHOLDER] indica texto pendiente de confirmación.
 */

export const PLACEHOLDER = '[PLACEHOLDER]'

export const contact = {
  phone: `${PLACEHOLDER} +51 999 999 999`,
  email: `${PLACEHOLDER} contacto@doshmotor.com`,
  hours: `${PLACEHOLDER} Lun–Vie 8:00–18:00 · Sáb 8:00–13:00`,
  address: `${PLACEHOLDER} Av. Ejemplo 123, Lima, Perú`,
  whatsappNumber: '51999999999',
  whatsappMessage: encodeURIComponent(
    `${PLACEHOLDER} Hola DOSH motor, deseo información sobre sus servicios.`,
  ),
  directionsUrl: `${PLACEHOLDER} https://maps.google.com/`,
  /** Reemplazar con iframe embed del cliente (Compartir → Insertar mapa). */
  mapsEmbedSrc: null,
  heroImage: '/images/mock/taller.jpg',
  heroEyebrow: 'Contáctenos',
  heroTitle: 'Estamos para atenderte',
  heroSubtitle: 'Teléfono, correo, horarios y ubicación del taller.',
}

export const whatsappUrl = () => {
  const base = `https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}`
  return `${base}?text=${contact.whatsappMessage}`
}

export const sections = {
  home: {
    title: 'Tu vehículo en manos expertas',
    subtitle:
      `${PLACEHOLDER} Taller automotriz con diagnóstico, mantenimiento y reparación. Calidad, transparencia y atención personalizada en cada servicio.`,
    heroImage: '/images/mock/hero.jpg',
    logo: '/logo_home.png',
    logoSize: 'md',
    highlights: [
      {
        title: 'Diagnóstico preciso',
        text: `${PLACEHOLDER} Equipos y técnicos calificados para identificar fallas a tiempo.`,
        icon: 'gauge',
      },
      {
        title: 'Repuestos de calidad',
        text: `${PLACEHOLDER} Trabajamos con proveedores confiables para tu tranquilidad.`,
        icon: 'wrench',
      },
      {
        title: 'Atención clara',
        text: `${PLACEHOLDER} Te explicamos el trabajo antes de autorizar cualquier reparación.`,
        icon: 'message',
      },
    ],
    ctaLabel: 'Agenda por WhatsApp',
  },
  descripcion: {
    title: 'Descripción del taller',
    lead: `${PLACEHOLDER} Somos un taller orientado al servicio integral del automóvil: desde mantenimiento preventivo hasta reparaciones complejas.`,
    body: [
      `${PLACEHOLDER} En DOSH motor S.A.C. combinamos experiencia técnica con procesos ordenados para que recibas tu vehículo en óptimas condiciones.`,
      `${PLACEHOLDER} Nuestro enfoque incluye revisión inicial, presupuesto transparente y seguimiento post-servicio.`,
    ],
    image: '/images/mock/taller.jpg',
    heroImage: '/images/mock/taller.jpg',
  },
  quienesSomos: {
    title: 'Quiénes somos',
    lead: `${PLACEHOLDER} Equipo apasionado por la mecánica automotriz y el trato honesto con cada cliente.`,
    values: [
      { title: 'Compromiso', text: `${PLACEHOLDER} Cuidamos tu vehículo como si fuera nuestro.` },
      { title: 'Transparencia', text: `${PLACEHOLDER} Información clara en cada etapa del servicio.` },
      { title: 'Mejora continua', text: `${PLACEHOLDER} Capacitación constante del personal técnico.` },
    ],
    teamImage: '/images/mock/equipo.jpg',
    heroImage: '/images/mock/equipo.jpg',
  },
  servicios: {
    eyebrow: 'Servicios',
    title: 'Lo que hacemos por tu vehículo',
    subtitle: 'Elegí el área que necesitás: mecánica o planchado y pintura.',
    heroImage: '/images/mock/mantenimiento.jpg',
  },
  serviceCategories: [
    {
      id: 'mecanica',
      slug: 'mecanica',
      navLabel: 'Mecánica',
      eyebrow: 'Área mecánica',
      title: 'Mecánica automotriz',
      subtitle: `${PLACEHOLDER} Mantenimiento, frenos, diagnóstico y sistemas del vehículo.`,
      heroImage: '/images/mock/mantenimiento.jpg',
      sortOrder: 1,
    },
    {
      id: 'planchado-pintura',
      slug: 'planchado-pintura',
      navLabel: 'Planchado y pintura',
      eyebrow: 'Carrocería',
      title: 'Planchado y pintura',
      subtitle: `${PLACEHOLDER} Restauración estética, enderezado y acabado de pintura.`,
      heroImage: '/images/mock/taller.jpg',
      sortOrder: 2,
    },
  ],
}

export const services = [
  {
    id: 1,
    slug: 'mantenimiento-preventivo',
    title: `${PLACEHOLDER} Mantenimiento preventivo`,
    excerpt: `${PLACEHOLDER} Cambio de aceite, filtros, revisión de frenos y fluidos.`,
    body: `${PLACEHOLDER} Programa de mantenimiento según kilometraje y uso del vehículo. Incluye checklist multipunto y recomendaciones por escrito.`,
    image: '/images/mock/mantenimiento.jpg',
    sortOrder: 1,
    isActive: true,
    categorySlug: 'mecanica',
  },
  {
    id: 2,
    slug: 'frenos-y-suspension',
    title: `${PLACEHOLDER} Frenos y suspensión`,
    excerpt: `${PLACEHOLDER} Pastillas, discos, amortiguadores y alineación.`,
    body: `${PLACEHOLDER} Diagnóstico de ruidos, vibraciones y desgaste. Repuestos según disponibilidad acordada con el cliente.`,
    image: '/images/mock/frenos.jpg',
    sortOrder: 2,
    isActive: true,
    categorySlug: 'mecanica',
  },
  {
    id: 3,
    slug: 'diagnostico-electronico',
    title: `${PLACEHOLDER} Diagnóstico electrónico`,
    excerpt: `${PLACEHOLDER} Lectura de códigos OBD y sistemas de gestión del motor.`,
    body: `${PLACEHOLDER} Identificación de fallas en sensores, inyección y sistemas auxiliares con reporte de hallazgos.`,
    image: '/images/mock/diagnostico.jpg',
    sortOrder: 3,
    isActive: true,
    categorySlug: 'mecanica',
  },
  {
    id: 4,
    slug: 'aire-acondicionado',
    title: `${PLACEHOLDER} Aire acondicionado`,
    excerpt: `${PLACEHOLDER} Recarga, detección de fugas y mantenimiento del circuito.`,
    body: `${PLACEHOLDER} Servicio de climatización para confort y eficiencia energética del vehículo.`,
    image: '/images/mock/aire.jpg',
    sortOrder: 4,
    isActive: true,
    categorySlug: 'mecanica',
  },
  {
    id: 5,
    slug: 'enderezado-carroceria',
    title: `${PLACEHOLDER} Enderezado de carrocería`,
    excerpt: `${PLACEHOLDER} Reparación de abolladuras y alineación de paneles.`,
    body: `${PLACEHOLDER} Recuperamos la forma original de piezas afectadas por golpes leves o moderados.`,
    image: '/images/mock/taller.jpg',
    sortOrder: 5,
    isActive: true,
    categorySlug: 'planchado-pintura',
  },
  {
    id: 6,
    slug: 'pintura-automotriz',
    title: `${PLACEHOLDER} Pintura automotriz`,
    excerpt: `${PLACEHOLDER} Igualación de color, barnizado y acabado en cabina.`,
    body: `${PLACEHOLDER} Preparación de superficie, aplicación y control de calidad del acabado final.`,
    image: '/images/mock/taller.jpg',
    sortOrder: 6,
    isActive: true,
    categorySlug: 'planchado-pintura',
  },
]

export const activeServices = () => services.filter((s) => s.isActive).sort((a, b) => a.sortOrder - b.sortOrder)

export const getServiceBySlug = (slug) => activeServices().find((s) => s.slug === slug)
