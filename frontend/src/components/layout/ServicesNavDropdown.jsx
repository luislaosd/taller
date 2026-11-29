import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { normalizeServiceCategories, servicesForCategory } from '../../data/serviceCategories'

const submenuLinkClass = ({ isActive }) =>
  `block px-4 py-2 text-sm font-semibold transition ${
    isActive ? 'bg-white/10 text-brand-orange' : 'text-white/90 hover:bg-white/10 hover:text-white'
  }`

export function ServicesNavDropdownDesktop({ label, categories, activeServices, navTypeStyle, navLinkClass }) {
  const list = normalizeServiceCategories(categories)

  return (
    <div className="group relative">
      <NavLink
        to="/servicios"
        className={({ isActive }) => `${navLinkClass({ isActive })} inline-flex items-center gap-1`}
        style={navTypeStyle}
      >
        {label}
        <ChevronDown size={16} className="opacity-80 transition group-hover:rotate-180" aria-hidden />
      </NavLink>
      <div className="pointer-events-none absolute left-0 top-full z-50 min-w-[16rem] pt-2 opacity-0 transition group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
        <ul className="overflow-hidden rounded-xl border border-white/10 bg-brand-blue py-2 shadow-xl" role="menu">
          <li role="none">
            <NavLink to="/servicios" end className={submenuLinkClass} style={navTypeStyle} role="menuitem">
              Ver todas las áreas
            </NavLink>
          </li>
          {list.map((cat) => {
            const count = servicesForCategory(activeServices, cat.slug).length
            return (
              <li key={cat.id} role="none">
                <NavLink
                  to={`/servicios/${cat.slug}`}
                  className={submenuLinkClass}
                  style={navTypeStyle}
                  role="menuitem"
                >
                  {cat.navLabel}
                  {count > 0 ? <span className="ml-1 text-xs text-white/50">({count})</span> : null}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export function ServicesNavMobile({ label, categories, navTypeStyle, onNavigate }) {
  const [open, setOpen] = useState(false)
  const list = normalizeServiceCategories(categories)

  return (
    <li>
      <button
        type="button"
        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 font-semibold text-white"
        style={navTypeStyle}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <ChevronDown size={18} className={`transition ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <ul className="mb-2 ml-2 space-y-1 border-l border-white/15 pl-3">
          <li>
            <Link
              to="/servicios"
              className="block rounded-lg px-3 py-2 text-sm font-semibold text-white/90 hover:bg-white/10"
              style={navTypeStyle}
              onClick={onNavigate}
            >
              Ver todas las áreas
            </Link>
          </li>
          {list.map((cat) => (
            <li key={cat.id}>
              <Link
                to={`/servicios/${cat.slug}`}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-white/90 hover:bg-white/10"
                style={navTypeStyle}
                onClick={onNavigate}
              >
                {cat.navLabel}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}