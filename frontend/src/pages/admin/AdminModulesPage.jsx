import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, Eye, EyeOff, GripVertical, Save } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { useSiteContent } from '../../context/SiteContentContext'
import {
  DEFAULT_NAVIGATION_MODULES,
  moveNavigationModule,
  normalizeNavigationModules,
} from '../../data/navigationModules'
import {
  MENU_FONT_PRESETS,
  MENU_SIZE_PRESETS,
  menuNavInlineStyle,
  normalizeMenuTypography,
} from '../../data/menuTypography'

const inputClass =
  'w-full rounded-lg border border-brand-neutral px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20'

export default function AdminModulesPage() {
  const { navigationModules, menuTypography, updateNavigationModules } = useSiteContent()
  const [modules, setModules] = useState(() => normalizeNavigationModules(navigationModules))
  const [typography, setTypography] = useState(() => normalizeMenuTypography(menuTypography))
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setModules(normalizeNavigationModules(navigationModules))
    setTypography(normalizeMenuTypography(menuTypography))
  }, [navigationModules, menuTypography])

  const toggleVisible = (id) => {
    setModules((list) => list.map((m) => (m.id === id ? { ...m, visible: !m.visible } : m)))
  }

  const moveModule = (id, direction) => {
    setModules((list) => moveNavigationModule(list, id, direction))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setError('')
    const normalized = normalizeNavigationModules(
      modules.map((m) => ({
        id: m.id,
        navLabel: m.navLabel,
        visible: m.visible,
      })),
    )
    const typo = normalizeMenuTypography(typography)
    if (!normalized.some((m) => m.visible)) {
      setError('Debe quedar al menos un módulo visible en el menú.')
      return
    }
    try {
      setSaving(true)
      await updateNavigationModules(normalized, typo)
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (err) {
      setError(err.message || 'No se pudo guardar.')
    } finally {
      setSaving(false)
    }
  }

  const previewStyle = menuNavInlineStyle(typography)

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-brand-blue">Menú y módulos</h1>
      <p className="mt-1 text-sm text-text-body/70">
        Orden, texto, visibilidad, tamaño y fuente del <strong>menú superior</strong> (barra azul). El listado del pie
        mantiene su estilo fijo. El contenido de cada página se edita en Home, Descripción, etc.
      </p>

      <form onSubmit={handleSave} className="mt-8 space-y-6">
        <section className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-brand-neutral/40">
          <h2 className="text-lg font-bold text-brand-blue">Tipografía del menú</h2>
          <p className="mt-1 text-xs text-text-body/65">
            Solo afecta la barra de navegación superior y el menú móvil. Fuentes de Google Fonts; «Por defecto del sitio»
            usa la misma fuente que el resto de la web.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-brand-blue">Fuente</span>
              <select
                className={`${inputClass} mt-1`}
                value={typography.fontFamily}
                onChange={(e) => setTypography((t) => ({ ...t, fontFamily: e.target.value }))}
              >
                {MENU_FONT_PRESETS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-brand-blue">Tamaño</span>
              <select
                className={`${inputClass} mt-1`}
                value={typography.fontSize}
                onChange={(e) => setTypography((t) => ({ ...t, fontSize: e.target.value }))}
              >
                {MENU_SIZE_PRESETS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div
            className="mt-4 rounded-lg bg-brand-blue px-4 py-3"
            aria-hidden
          >
            <p className="text-xs text-white/60 mb-2">Vista previa</p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {modules
                .filter((m) => m.visible)
                .map((m) => (
                  <span key={m.id} className="font-semibold text-white" style={previewStyle}>
                    {m.navLabel}
                  </span>
                ))}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-brand-blue">Módulos</h2>
          <p className="text-xs text-text-body/65">
            Usá las flechas para cambiar el orden en el menú (arriba = más a la izquierda). Ocultar un módulo no lo quita
            de la lista; solo deja de mostrarse en la web.
          </p>
          {modules.map((mod, index) => {
            const defaults = DEFAULT_NAVIGATION_MODULES.find((d) => d.id === mod.id)
            return (
              <div
                key={mod.id}
                className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-brand-neutral/40 sm:flex-row sm:items-center"
              >
                <div className="flex shrink-0 items-center gap-1 sm:flex-col sm:pt-6">
                  <GripVertical className="hidden h-5 w-5 text-text-body/35 sm:block" aria-hidden />
                  <span className="min-w-[1.5rem] text-center text-xs font-bold text-text-body/45 sm:min-w-0">
                    {index + 1}
                  </span>
                  <div className="flex gap-0.5">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => moveModule(mod.id, -1)}
                      className="rounded-lg border border-brand-neutral/50 p-2 text-brand-blue transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-35"
                      aria-label={`Subir ${mod.navLabel}`}
                      title="Mover arriba"
                    >
                      <ArrowUp size={16} />
                    </button>
                    <button
                      type="button"
                      disabled={index === modules.length - 1}
                      onClick={() => moveModule(mod.id, 1)}
                      className="rounded-lg border border-brand-neutral/50 p-2 text-brand-blue transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-35"
                      aria-label={`Bajar ${mod.navLabel}`}
                      title="Mover abajo"
                    >
                      <ArrowDown size={16} />
                    </button>
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-body/50">{defaults?.path}</p>
                  <label className="mt-1 block text-sm font-semibold text-brand-blue">Título en el menú</label>
                  <input
                    className={inputClass}
                    value={mod.navLabel}
                    onChange={(e) =>
                      setModules((list) =>
                        list.map((m) => (m.id === mod.id ? { ...m, navLabel: e.target.value } : m)),
                      )
                    }
                    required
                  />
                </div>
                <button
                  type="button"
                  onClick={() => toggleVisible(mod.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold transition ${
                    mod.visible
                      ? 'border-green-200 bg-green-50 text-green-800 hover:bg-green-100'
                      : 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {mod.visible ? <Eye size={18} /> : <EyeOff size={18} />}
                  {mod.visible ? 'Visible' : 'Oculto'}
                </button>
              </div>
            )
          })}
        </section>

        {error && (
          <p className="text-sm font-semibold text-red-600" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" variant="primary" className="inline-flex" disabled={saving}>
          <Save size={18} /> {saving ? 'Guardando…' : saved ? 'Guardado ✓' : 'Guardar menú'}
        </Button>
      </form>
    </div>
  )
}