/** Tamaños del logo (navbar, pie, admin, login). Misma escala conceptual que el menú. */

export const DEFAULT_LOGO_SIZE = 'md'

export const LOGO_SIZE_PRESETS = [
  {
    id: 'sm',
    label: 'Pequeño',
    nav: 'h-8 w-auto max-w-[140px] object-contain object-left sm:h-9 sm:max-w-[160px] md:h-10 md:max-w-[180px]',
    footer: 'h-8 w-auto max-w-[120px] object-contain object-left brightness-110',
    admin: 'h-8 w-auto max-w-[120px] object-contain object-left',
    login: 'h-10 w-auto max-w-[160px] object-contain',
    preview: 'h-10 w-auto max-w-[180px]',
  },
  {
    id: 'md',
    label: 'Mediano (recomendado)',
    nav: 'h-12 w-auto max-w-[200px] object-contain object-left sm:h-14 sm:max-w-[220px] md:h-16 md:max-w-[240px]',
    footer: 'h-12 w-auto max-w-[180px] object-contain object-left brightness-110',
    admin: 'h-10 w-auto max-w-[160px] object-contain object-left',
    login: 'mx-auto h-14 w-auto max-w-[200px] object-contain',
    preview: 'h-14 w-auto max-w-[240px]',
  },
  {
    id: 'lg',
    label: 'Grande',
    nav: 'h-14 w-auto max-w-[220px] object-contain object-left sm:h-16 sm:max-w-[260px] md:h-[4.5rem] md:max-w-[280px]',
    footer: 'h-14 w-auto max-w-[210px] object-contain object-left brightness-110',
    admin: 'h-12 w-auto max-w-[190px] object-contain object-left',
    login: 'mx-auto h-16 w-auto max-w-[240px] object-contain',
    preview: 'h-16 w-auto max-w-[280px]',
  },
  {
    id: 'xl',
    label: 'Muy grande',
    nav: 'h-16 w-auto max-w-[240px] object-contain object-left sm:h-[4.5rem] sm:max-w-[280px] md:h-20 md:max-w-[320px]',
    footer: 'h-16 w-auto max-w-[230px] object-contain object-left brightness-110',
    admin: 'h-14 w-auto max-w-[210px] object-contain object-left',
    login: 'mx-auto h-[4.5rem] w-auto max-w-[280px] object-contain',
    preview: 'h-[4.5rem] w-auto max-w-[300px]',
  },
]

const sizeIds = new Set(LOGO_SIZE_PRESETS.map((s) => s.id))

export function normalizeLogoSize(raw) {
  if (!raw || typeof raw !== 'string') return DEFAULT_LOGO_SIZE
  return sizeIds.has(raw) ? raw : DEFAULT_LOGO_SIZE
}

export function getLogoSizePreset(id) {
  return LOGO_SIZE_PRESETS.find((s) => s.id === id) || LOGO_SIZE_PRESETS[1]
}

export function logoSizeClasses(sizeId, variant = 'nav') {
  const preset = getLogoSizePreset(normalizeLogoSize(sizeId))
  return preset[variant] || preset.nav
}