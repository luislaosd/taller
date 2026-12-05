const LOGO_CACHE_KEY = 'dosh_cms_logo_v1'

export function readSiteLogoCache() {
  try {
    const raw = localStorage.getItem(LOGO_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    const logo = typeof parsed?.logo === 'string' ? parsed.logo.trim() : ''
    if (!logo) return null
    return {
      logo,
      logoSize: typeof parsed.logoSize === 'string' ? parsed.logoSize : 'md',
    }
  } catch {
    return null
  }
}

/** Guarda logo configurado en Home para pintar sin flash antes del fetch a la API. */
export function writeSiteLogoCache(home) {
  if (!home || typeof home !== 'object') return
  const logo = (home.logo || '').trim()
  if (!logo) {
    localStorage.removeItem(LOGO_CACHE_KEY)
    return
  }
  localStorage.setItem(
    LOGO_CACHE_KEY,
    JSON.stringify({
      logo,
      logoSize: home.logoSize || 'md',
    }),
  )
}