import { contact as defaultContact, sections as defaultSections, services as defaultServices } from './mockContent'
import { normalizeServiceCategories } from './serviceCategories'
import { readSiteLogoCache, writeSiteLogoCache } from '../utils/siteLogoCache'

export function mergeSectionsWithDefaults(sections) {
  const base = defaultSections
  const src = sections || {}
  return {
    ...base,
    ...src,
    home: { ...base.home, ...src.home },
    descripcion: { ...base.descripcion, ...src.descripcion },
    quienesSomos: { ...base.quienesSomos, ...src.quienesSomos },
    servicios: { ...base.servicios, ...src.servicios },
    serviceCategories: normalizeServiceCategories(src.serviceCategories ?? base.serviceCategories),
  }
}
import { DEFAULT_NAVIGATION_MODULES, normalizeNavigationModules } from './navigationModules'
import { DEFAULT_MENU_TYPOGRAPHY, normalizeMenuTypography } from './menuTypography'

const STORAGE_KEY = 'dosh_cms_v1'

const clone = (obj) => JSON.parse(JSON.stringify(obj))

const defaultState = () => ({
  sections: clone(defaultSections),
  contact: clone(defaultContact),
  services: clone(defaultServices),
  serviceSlugRedirects: {},
  navigationModules: DEFAULT_NAVIGATION_MODULES.map((m) => ({ ...m })),
  menuTypography: { ...DEFAULT_MENU_TYPOGRAPHY },
})

function sectionsWithoutHeroImages(sections) {
  const merged = mergeSectionsWithDefaults(sections)
  const logoCache = readSiteLogoCache()
  const out = {}
  for (const [key, val] of Object.entries(merged)) {
    if (key === 'serviceCategories' && Array.isArray(val)) {
      out[key] = val.map((c) => ({ ...c, heroImage: null }))
    } else if (val && typeof val === 'object' && !Array.isArray(val)) {
      const next = { ...val, heroImage: null }
      if (key === 'home') {
        next.logo = logoCache?.logo ?? ''
        if (logoCache?.logoSize) next.logoSize = logoCache.logoSize
      }
      out[key] = next
    } else {
      out[key] = val
    }
  }
  return out
}

/** Estado inicial en producción (API): evita mostrar héroes viejos de localStorage antes del fetch. */
export function createApiBootstrapContent() {
  const state = defaultState()
  return {
    ...state,
    sections: sectionsWithoutHeroImages({}),
    contact: { ...state.contact, heroImage: null },
    /** Evita mostrar la maqueta (6 ítems) si la API falla o está cargando. */
    services: [],
  }
}

export function loadPersistedContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState()
    const parsed = JSON.parse(raw)
    return {
      sections: mergeSectionsWithDefaults(parsed.sections),
      contact: { ...defaultState().contact, ...(parsed.contact || {}) },
      services: Array.isArray(parsed.services) ? parsed.services : defaultState().services,
      serviceSlugRedirects:
        parsed.serviceSlugRedirects && typeof parsed.serviceSlugRedirects === 'object'
          ? parsed.serviceSlugRedirects
          : {},
      navigationModules: normalizeNavigationModules(parsed.navigationModules),
      menuTypography: normalizeMenuTypography(parsed.menuTypography),
    }
  } catch {
    return defaultState()
  }
}

export function persistContent(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  if (state?.sections?.home) writeSiteLogoCache(state.sections.home)
}

export function resetContentToDefaults() {
  localStorage.removeItem(STORAGE_KEY)
  return defaultState()
}

export const SECTION_KEYS = {
  home: { label: 'Home', path: 'home' },
  descripcion: { label: 'Descripción', path: 'descripcion' },
  quienesSomos: { label: 'Quiénes somos', path: 'quienes-somos' },
  contacto: { label: 'Contáctenos', path: 'contacto' },
}
