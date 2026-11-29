import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { useSiteContent } from '../../context/SiteContentContext'
import HeroImageField from '../../components/admin/HeroImageField'
import { DEFAULT_SERVICE_CATEGORIES, normalizeServiceCategories } from '../../data/serviceCategories'

const inputClass =
  'w-full rounded-lg border border-brand-neutral px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20'

function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-brand-blue">{label}</label>
      {hint && <p className="mb-1 text-xs text-text-body/65">{hint}</p>}
      {children}
    </div>
  )
}

export default function AdminServiceCategoriesPage() {
  const { sections, updateSections } = useSiteContent()
  const [form, setForm] = useState(() => normalizeServiceCategories(sections.serviceCategories))
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setForm(normalizeServiceCategories(sections.serviceCategories))
  }, [sections.serviceCategories])

  const patchCategory = (id, patch) => {
    setForm((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    const slugs = form.map((c) => c.slug)
    if (new Set(slugs).size !== slugs.length) {
      alert('Cada subsección debe tener un slug distinto en la URL.')
      return
    }
    try {
      setSaving(true)
      await updateSections({ serviceCategories: form })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-brand-blue">Subsecciones de servicios</h1>
      <p className="mt-1 text-sm text-text-body/70">
        Definí las áreas del menú (p. ej. Mecánica y Planchado y pintura). Cada una tiene página en{' '}
        <span className="font-mono text-xs">/servicios/[slug]</span>.
      </p>

      <form onSubmit={handleSave} className="mt-8 space-y-10">
        {form.map((cat) => {
          const defaults = DEFAULT_SERVICE_CATEGORIES.find((d) => d.id === cat.id)
          return (
            <section
              key={cat.id}
              className="space-y-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-brand-neutral/40"
            >
              <h2 className="text-lg font-bold text-brand-blue">
                {defaults?.navLabel || cat.navLabel}{' '}
                <span className="text-sm font-normal text-text-body/55">(id fijo: {cat.id})</span>
              </h2>
              <Field label="Texto en el menú" hint="Aparece en el desplegable de Servicios.">
                <input
                  className={inputClass}
                  value={cat.navLabel || ''}
                  onChange={(e) => patchCategory(cat.id, { navLabel: e.target.value })}
                />
              </Field>
              <Field
                label="Slug (URL)"
                hint={`Ruta pública: /servicios/${cat.slug || '…'}. No debe coincidir con el slug de ningún servicio.`}
              >
                <input
                  className={inputClass}
                  value={cat.slug || ''}
                  onChange={(e) => patchCategory(cat.id, { slug: slugify(e.target.value) })}
                />
              </Field>
              <Field label="Etiqueta superior (eyebrow)">
                <input
                  className={inputClass}
                  value={cat.eyebrow || ''}
                  onChange={(e) => patchCategory(cat.id, { eyebrow: e.target.value })}
                />
              </Field>
              <Field label="Título de la página">
                <input
                  className={inputClass}
                  value={cat.title || ''}
                  onChange={(e) => patchCategory(cat.id, { title: e.target.value })}
                />
              </Field>
              <Field label="Subtítulo">
                <textarea
                  className={inputClass}
                  rows={2}
                  value={cat.subtitle || ''}
                  onChange={(e) => patchCategory(cat.id, { subtitle: e.target.value })}
                />
              </Field>
              <HeroImageField
                label="Imagen hero"
                hint="Cabecera de la página de esta subsección."
                value={cat.heroImage || ''}
                onChange={(heroImage) => patchCategory(cat.id, { heroImage })}
              />
            </section>
          )
        })}
        <Button type="submit" variant="primary" disabled={saving}>
          <Save size={18} /> {saving ? 'Guardando…' : saved ? 'Guardado' : 'Guardar subsecciones'}
        </Button>
      </form>
    </div>
  )
}