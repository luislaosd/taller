import { PLACEHOLDER } from './mockContent'

export const DEFAULT_SERVICE_CATEGORIES = [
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
]

const byId = Object.fromEntries(DEFAULT_SERVICE_CATEGORIES.map((c) => [c.id, c]))

export function normalizeServiceCategories(raw) {
  const list = Array.isArray(raw) ? raw : []
  return DEFAULT_SERVICE_CATEGORIES.map((defaults) => {
    const saved = list.find((c) => c.id === defaults.id) || {}
    const slug = String(saved.slug ?? defaults.slug).trim() || defaults.slug
    return {
      ...defaults,
      ...saved,
      id: defaults.id,
      slug,
      navLabel: String(saved.navLabel ?? defaults.navLabel).trim() || defaults.navLabel,
      eyebrow: String(saved.eyebrow ?? defaults.eyebrow).trim() || defaults.eyebrow,
      title: String(saved.title ?? defaults.title).trim() || defaults.title,
      subtitle: String(saved.subtitle ?? defaults.subtitle ?? '').trim() || defaults.subtitle,
      heroImage: saved.heroImage ?? defaults.heroImage,
      sortOrder: saved.sortOrder ?? defaults.sortOrder,
    }
  }).sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
}

export function getCategoryBySlug(categories, slug) {
  if (!slug) return null
  return normalizeServiceCategories(categories).find((c) => c.slug === slug) || null
}

export function getCategoryById(categories, id) {
  const cat = byId[id]
  const list = normalizeServiceCategories(categories)
  return list.find((c) => c.id === id) || cat || null
}

export function servicesForCategory(services, categorySlug, { activeOnly = true } = {}) {
  const list = activeOnly ? services.filter((s) => s.isActive !== false) : [...services]
  return list
    .filter((s) => (s.categorySlug || DEFAULT_SERVICE_CATEGORIES[0].slug) === categorySlug)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
}

export function categorySlugForService(categories, service) {
  const slug = service?.categorySlug || DEFAULT_SERVICE_CATEGORIES[0].slug
  const cat = getCategoryBySlug(categories, slug)
  return cat?.slug || DEFAULT_SERVICE_CATEGORIES[0].slug
}