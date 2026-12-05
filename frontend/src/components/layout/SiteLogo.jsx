import { useSiteContent } from '../../context/SiteContentContext'
import { useCmsApi } from '../../config/apiConfig'
import { getSiteLogoUrl, hasConfiguredSiteLogo } from '../../utils/siteLogo'
import { resolveMediaUrl } from '../../utils/mediaUrl'
import { logoSizeClasses, normalizeLogoSize } from '../../utils/siteLogoSize'

export default function SiteLogo({ variant = 'nav', className = '', alt = 'DOSH motor S.A.C.' }) {
  const { sections, loading, loadError } = useSiteContent()
  const home = sections?.home
  const sizeClasses = logoSizeClasses(normalizeLogoSize(home?.logoSize), variant)
  const classes = [sizeClasses, className].filter(Boolean).join(' ')

  const configured = hasConfiguredSiteLogo(home)
  const waitingForCmsLogo = useCmsApi && loading && !configured
  const allowDefault = !useCmsApi || (Boolean(loadError) && !configured)
  const raw = waitingForCmsLogo ? '' : getSiteLogoUrl(home, { fallbackToDefault: allowDefault })
  const src = raw ? resolveMediaUrl(raw) || raw : ''

  if (!src) {
    return <span className={`inline-block shrink-0 ${classes}`} aria-hidden />
  }

  return <img src={src} alt={alt} className={classes} loading="eager" decoding="async" />
}