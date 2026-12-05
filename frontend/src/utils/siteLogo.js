export const DEFAULT_SITE_LOGO = '/logo_home.png'

export function getSiteLogoUrl(home, { fallbackToDefault = true } = {}) {
  const src = (home?.logo || '').trim()
  if (src) return src
  return fallbackToDefault ? DEFAULT_SITE_LOGO : ''
}

export function hasConfiguredSiteLogo(home) {
  return Boolean((home?.logo || '').trim())
}