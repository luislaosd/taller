export const DEFAULT_NAVIGATION_MODULES = [
  { id: 'home', path: '/', end: true, navLabel: 'Home', visible: true },
  { id: 'descripcion', path: '/descripcion', end: false, navLabel: 'Descripción', visible: true },
  { id: 'quienes-somos', path: '/quienes-somos', end: false, navLabel: 'Quiénes somos', visible: true },
  { id: 'servicios', path: '/servicios', end: false, navLabel: 'Servicios', visible: true },
  { id: 'contacto', path: '/contacto', end: false, navLabel: 'Contáctenos', visible: true },
]

const byId = Object.fromEntries(DEFAULT_NAVIGATION_MODULES.map((m) => [m.id, m]))
const defaultIdOrder = DEFAULT_NAVIGATION_MODULES.map((m) => m.id)

/**
 * Fusiona datos guardados con los módulos por defecto y conserva el orden del listado guardado.
 */
export function normalizeNavigationModules(raw) {
  const list = Array.isArray(raw) ? raw : raw?.modules
  if (!list?.length) return DEFAULT_NAVIGATION_MODULES.map((m) => ({ ...m }))

  const savedById = {}
  const orderIds = []
  for (const item of list) {
    const id = item?.id
    if (!id || !byId[id]) continue
    savedById[id] = item
    if (!orderIds.includes(id)) orderIds.push(id)
  }
  for (const id of defaultIdOrder) {
    if (!orderIds.includes(id)) orderIds.push(id)
  }

  return orderIds.map((id) => {
    const defaults = byId[id]
    const saved = savedById[id] || {}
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

export function moveNavigationModule(list, id, direction) {
  const index = list.findIndex((m) => m.id === id)
  if (index < 0) return list
  const target = index + direction
  if (target < 0 || target >= list.length) return list
  const next = [...list]
  ;[next[index], next[target]] = [next[target], next[index]]
  return next
}