import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useSiteContent } from '../../context/SiteContentContext'
import { buildWhatsappUrl } from '../../utils/whatsapp'
import { ExternalButtonLink } from '../ui/Button'
import SiteLogo from './SiteLogo'
import { getVisibleNavModules } from '../../data/navigationModules'
import { menuNavInlineStyle } from '../../data/menuTypography'
import { ServicesNavDropdownDesktop, ServicesNavMobile } from './ServicesNavDropdown'

const navLinkClass = ({ isActive }) =>
  `font-semibold transition ${
    isActive ? 'text-brand-orange' : 'text-white/90 hover:text-white'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { contact, activeServices, navigationModules, menuTypography, sections } = useSiteContent()
  const navTypeStyle = menuNavInlineStyle(menuTypography)
  const whatsappUrl = buildWhatsappUrl(contact)
  const links = getVisibleNavModules(navigationModules).map((m) => ({
    to: m.path,
    label: m.navLabel,
    end: m.end,
    id: m.id,
  }))

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-blue shadow-lg shadow-brand-blue/20">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <SiteLogo variant="nav" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Principal">
          {links.map((item) =>
            item.id === 'servicios' ? (
              <ServicesNavDropdownDesktop
                key={item.to}
                label={item.label}
                categories={sections.serviceCategories}
                activeServices={activeServices}
                navTypeStyle={navTypeStyle}
                navLinkClass={navLinkClass}
              />
            ) : (
              <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass} style={navTypeStyle}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden lg:block">
          <ExternalButtonLink
            href={whatsappUrl}
            variant="primary"
            className="rounded-lg px-4 py-2 text-sm font-bold"
          >
            WhatsApp
          </ExternalButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex rounded-lg p-2 text-white lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-white/10 bg-brand-blue px-4 py-4 lg:hidden"
          aria-label="Menú móvil"
        >
          <ul className="flex flex-col gap-1">
            {links.map((item) =>
              item.id === 'servicios' ? (
                <ServicesNavMobile
                  key={item.to}
                  label={item.label}
                  categories={sections.serviceCategories}
                  navTypeStyle={navTypeStyle}
                  onNavigate={() => setOpen(false)}
                />
              ) : (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2.5 font-semibold ${
                        isActive ? 'bg-white/10 text-brand-orange' : 'text-white'
                      }`
                    }
                    style={navTypeStyle}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
            <li className="mt-3 border-t border-white/10 pt-3">
              <ExternalButtonLink
                href={whatsappUrl}
                variant="primary"
                className="w-full justify-center py-2.5 text-base font-bold"
                onClick={() => setOpen(false)}
              >
                WhatsApp
              </ExternalButtonLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
