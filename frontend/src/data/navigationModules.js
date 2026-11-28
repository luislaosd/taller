export const DEFAULT_NAVIGATION_MODULES = [
  { id: 'home', path: '/', end: true, navLabel: 'Home', visible: true },
  { id: 'descripcion', path: '/descripcion', end: false, navLabel: 'Descripción', visible: true },
  { id: 'quienes-somos', path: '/quienes-somos', end: false, navLabel: 'Quiénes somos', visible: true },
  { id: 'servicios', path: '/servicios', end: false, navLabel: 'Servicios', visible: true },
  { id: 'contacto', path: '/contacto', end: false, navLabel: 'Contáctenos', visible: true },
]

const byId = Object.fromEntries(DEFAULT_NAVIGATION_MODULES.map((m) => [m.id, m]))

export function normalizeNavigationModules(raw) {
  const list = Array.isArray(raw) ? raw : raw?.modules
  if (!list?.length) return DEFAULT_NAVIGATION_MODULES.map((m) => ({ ...m }))
  return DEFAULT_NAVIGATION_MODULES.map((defaults) => {
    const saved = list.find((m) => m.id === defaults.id) || {}
    return {
      ...defaults,
      navLabel: String(saved.navLabel ?? defaults.navLabel).trim() || defaults.navLabel,
      visible: saved.visible !== false,
    }
  })
}

export function getVisibleNavModules(navigationModules) {
  return normalizeNavigationModules(navigationModules).filter((m) => m.visible)
}

export function isModuleVisible(navigationModules, moduleId) {
  const mod = normalizeNavigationModules(navigationModules).find((m) => m.id === moduleId)
  return mod ? mod.visible : true
}

export function getModuleById(moduleId) {
  return byId[moduleId]
}