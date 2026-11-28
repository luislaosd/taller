import { useEffect } from 'react'
import { useSiteContent } from '../../context/SiteContentContext'
import { googleFontsHrefForMenu } from '../../data/menuTypography'

const LINK_ID = 'dosh-menu-google-font'

export default function MenuTypographyHead() {
  const { menuTypography } = useSiteContent()
  const href = googleFontsHrefForMenu(menuTypography)

  useEffect(() => {
    const existing = document.getElementById(LINK_ID)
    if (!href) {
      existing?.remove()
      return
    }
    let link = existing
    if (!link) {
      link = document.createElement('link')
      link.id = LINK_ID
      link.rel = 'stylesheet'
      document.head.appendChild(link)
    }
    link.href = href
  }, [href])

  return null
}