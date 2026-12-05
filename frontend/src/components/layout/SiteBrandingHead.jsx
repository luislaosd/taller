import { useEffect } from 'react'
import { useSiteContent } from '../../context/SiteContentContext'
import { useCmsApi } from '../../config/apiConfig'
import { getSiteLogoUrl, hasConfiguredSiteLogo } from '../../utils/siteLogo'
import { resolveMediaUrl } from '../../utils/mediaUrl'

/** Sincroniza favicon con el logo configurado en Home (admin). */
export default function SiteBrandingHead() {
  const { sections, loading, loadError } = useSiteContent()
  const home = sections?.home

  const configured = hasConfiguredSiteLogo(home)
  const waitingForCmsLogo = useCmsApi && loading && !configured
  const allowDefault = !useCmsApi || (Boolean(loadError) && !configured)
  const raw = waitingForCmsLogo ? '' : getSiteLogoUrl(home, { fallbackToDefault: allowDefault })
  const logoUrl = raw ? resolveMediaUrl(raw) || raw : ''

  useEffect(() => {
    if (!logoUrl) return
    let link = document.querySelector('link[rel="icon"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'icon'
      document.head.appendChild(link)
    }
    if (link.getAttribute('href') === logoUrl) return
    link.href = logoUrl
    if (logoUrl.endsWith('.png')) link.type = 'image/png'
    else if (/\.jpe?g$/i.test(logoUrl)) link.type = 'image/jpeg'
    else link.removeAttribute('type')
  }, [logoUrl])

  return null
}