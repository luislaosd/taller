export const DEFAULT_MENU_TYPOGRAPHY = {
  fontFamily: 'site',
  fontSize: 'md',
}

export const MENU_FONT_PRESETS = [
  { id: 'site', label: 'Por defecto del sitio', stack: 'var(--font-sans)', googleQuery: null },
  { id: 'inter', label: 'Inter', stack: '"Inter", ui-sans-serif, system-ui, sans-serif', googleQuery: 'Inter:wght@500;600;700' },
  { id: 'roboto', label: 'Roboto', stack: '"Roboto", ui-sans-serif, system-ui, sans-serif', googleQuery: 'Roboto:wght@500;700' },
  { id: 'montserrat', label: 'Montserrat', stack: '"Montserrat", ui-sans-serif, system-ui, sans-serif', googleQuery: 'Montserrat:wght@500;600;700' },
  { id: 'oswald', label: 'Oswald (condensada)', stack: '"Oswald", "Roboto Condensed", ui-sans-serif, sans-serif', googleQuery: 'Oswald:wght@500;600;700' },
  { id: 'barlow', label: 'Barlow', stack: '"Barlow", ui-sans-serif, system-ui, sans-serif', googleQuery: 'Barlow:wght@500;600;700' },
  { id: 'nunito-sans', label: 'Nunito Sans', stack: '"Nunito Sans", ui-sans-serif, system-ui, sans-serif', googleQuery: 'Nunito+Sans:wght@500;600;700' },
  { id: 'work-sans', label: 'Work Sans', stack: '"Work Sans", ui-sans-serif, system-ui, sans-serif', googleQuery: 'Work+Sans:wght@500;600;700' },
]

export const MENU_SIZE_PRESETS = [
  { id: 'sm', label: 'Pequeño', fontSize: '0.75rem' },
  { id: 'md', label: 'Mediano (recomendado)', fontSize: '0.875rem' },
  { id: 'lg', label: 'Grande', fontSize: '1rem' },
  { id: 'xl', label: 'Muy grande', fontSize: '1.125rem' },
]

const fontIds = new Set(MENU_FONT_PRESETS.map((f) => f.id))
const sizeIds = new Set(MENU_SIZE_PRESETS.map((s) => s.id))

export function normalizeMenuTypography(raw) {
  const base = { ...DEFAULT_MENU_TYPOGRAPHY }
  if (!raw || typeof raw !== 'object') return base
  return {
    fontFamily: fontIds.has(raw.fontFamily) ? raw.fontFamily : base.fontFamily,
    fontSize: sizeIds.has(raw.fontSize) ? raw.fontSize : base.fontSize,
  }
}

export function getMenuFontPreset(id) {
  return MENU_FONT_PRESETS.find((f) => f.id === id) || MENU_FONT_PRESETS[0]
}

export function getMenuSizePreset(id) {
  return MENU_SIZE_PRESETS.find((s) => s.id === id) || MENU_SIZE_PRESETS[1]
}

export function menuNavInlineStyle(typography) {
  const t = normalizeMenuTypography(typography)
  const font = getMenuFontPreset(t.fontFamily)
  const size = getMenuSizePreset(t.fontSize)
  return {
    fontFamily: font.stack,
    fontSize: size.fontSize,
  }
}

export function googleFontsHrefForMenu(typography) {
  const font = getMenuFontPreset(normalizeMenuTypography(typography).fontFamily)
  if (!font.googleQuery) return null
  return `https://fonts.googleapis.com/css2?family=${font.googleQuery}&display=swap`
}