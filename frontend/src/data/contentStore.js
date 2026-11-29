import { contact as defaultContact, sections as defaultSections, services as defaultServices } from './mockContent'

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
  return Object.fromEntries(
    Object.entries(merged).map(([key, val]) => [key, { ...val, heroImage: null }]),
  )
}

/** Estado inicial en producción (API): evita mostrar héroes viejos de localStorage antes del fetch. */
export function createApiBootstrapContent() {
  const state = defaultState()
  return {
    ...state,
    sections: sectionsWithoutHeroImages({}),
    contact: { ...state.contact, heroImage: null },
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
