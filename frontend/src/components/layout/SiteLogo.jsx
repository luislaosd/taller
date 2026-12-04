import { useSiteContent } from '../../context/SiteContentContext'
import { getSiteLogoUrl } from '../../utils/siteLogo'
import { resolveMediaUrl } from '../../utils/mediaUrl'
import { logoSizeClasses, normalizeLogoSize } from '../../utils/siteLogoSize'

export default function SiteLogo({ variant = 'nav', className = '', alt = 'DOSH motor S.A.C.' }) {
  const { sections } = useSiteContent()
  const home = sections?.home
  const raw = getSiteLogoUrl(home)
  const src = resolveMediaUrl(raw) || raw
  const sizeClasses = logoSizeClasses(normalizeLogoSize(home?.logoSize), variant)
  const classes = [sizeClasses, className].filter(Boolean).join(' ')

  return <img key={src} src={src} alt={alt} className={classes} loading="eager" decoding="async" />
}