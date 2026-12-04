import { useState, useEffect } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { Save } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { useSiteContent } from '../../context/SiteContentContext'
import { mapsEmbedInputHint, normalizeMapsEmbedSrc } from '../../utils/mapsEmbed'
import HeroImageField from '../../components/admin/HeroImageField'
import SiteLogoField from '../../components/admin/SiteLogoField'

const KEY_MAP = {
  home: 'home',
  descripcion: 'descripcion',
  'quienes-somos': 'quienesSomos',
  servicios: 'servicios',
  contacto: null,
}

function Field({ label, children, hint }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-brand-blue">{label}</label>
      {hint && <p className="mb-1 text-xs text-text-body/60">{hint}</p>}
      <div className="mt-1">{children}</div>
    </div>
  )
}

const inputClass =
  'w-full rounded-lg border border-brand-neutral px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20'

export default function AdminSectionPage() {
  const { key } = useParams()
  const { sections, contact, updateSections, updateContact } = useSiteContent()
  const sectionKey = KEY_MAP[key]
  const [saved, setSaved] = useState(false)

  const [form, setForm] = useState({})

  useEffect(() => {
    if (key === 'contacto') {
      setForm({ ...contact })
    } else if (sectionKey && sections[sectionKey]) {
      setForm(JSON.parse(JSON.stringify(sections[sectionKey])))
    }
  }, [key, sectionKey, sections, contact])

  if (!(key in KEY_MAP)) {
    return <Navigate to="/admin" replace />
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      if (key === 'contacto') {
        const mapsEmbedSrc = normalizeMapsEmbedSrc(form.mapsEmbedSrc)
        await updateContact({ ...form, mapsEmbedSrc })
      } else {
        await updateSections({ [sectionKey]: form })
      }
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (err) {
      alert(err.message || 'No se pudo guardar.')
    }
  }

  const title =
    key === 'contacto'
      ? 'Contáctenos'
      : key === 'quienes-somos'
        ? 'Quiénes somos'
        : key === 'servicios'
          ? 'Página Servicios'
          : key.charAt(0).toUpperCase() + key.slice(1)

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-brand-blue">Editar: {title}</h1>
      <p className="mt-1 text-sm text-text-body/70">Guardar publica los cambios en la web (API o este navegador en maqueta).</p>

      <form onSubmit={handleSave} className="mt-8 space-y-5 rounded-xl bg-white p-6 shadow-sm ring-1 ring-brand-neutral/40">
        {key === 'home' && (
          <>
            <Field label="Título principal">
              <input className={inputClass} value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </Field>
            <Field label="Subtítulo">
              <textarea className={inputClass} rows={3} value={form.subtitle || ''} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
            </Field>
            <SiteLogoField
              value={form.logo || ''}
              onChange={(logo) => setForm({ ...form, logo })}
              size={form.logoSize}
              onSizeChange={(logoSize) => setForm({ ...form, logoSize })}
            />
            <HeroImageField
              label="Imagen hero"
              hint="Fondo de la portada Home. URL, ruta /public o subir (con API)."
              value={form.heroImage || ''}
              onChange={(heroImage) => setForm({ ...form, heroImage })}
            />
            <Field label="Texto botón WhatsApp">
              <input className={inputClass} value={form.ctaLabel || ''} onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })} />
            </Field>
          </>
        )}

        {key === 'descripcion' && (
          <>
            <Field label="Título">
              <input className={inputClass} value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </Field>
            <Field label="Introducción">
              <textarea className={inputClass} rows={2} value={form.lead || ''} onChange={(e) => setForm({ ...form, lead: e.target.value })} />
            </Field>
            <HeroImageField
              label="Imagen hero"
              hint="Cabecera azul de la página Descripción."
              value={form.heroImage || ''}
              onChange={(heroImage) => setForm({ ...form, heroImage })}
            />
            <Field label="Párrafos (uno por línea)">
              <textarea
                className={inputClass}
                rows={5}
                value={(form.body || []).join('\n')}
                onChange={(e) => setForm({ ...form, body: e.target.value.split('\n').filter(Boolean) })}
              />
            </Field>
            <Field label="Imagen del contenido (cuerpo)" hint="Distinta de la imagen hero.">
              <input className={inputClass} value={form.image || ''} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </Field>
          </>
        )}

        {key === 'quienes-somos' && (
          <>
            <Field label="Título">
              <input className={inputClass} value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </Field>
            <Field label="Introducción">
              <textarea className={inputClass} rows={2} value={form.lead || ''} onChange={(e) => setForm({ ...form, lead: e.target.value })} />
            </Field>
            <HeroImageField
              label="Imagen hero"
              hint="Cabecera de la página Quiénes somos."
              value={form.heroImage || ''}
              onChange={(heroImage) => setForm({ ...form, heroImage })}
            />
            <Field label="Imagen equipo (contenido)" hint="Foto dentro de la página, distinta del hero.">
              <input className={inputClass} value={form.teamImage || ''} onChange={(e) => setForm({ ...form, teamImage: e.target.value })} />
            </Field>
            {(form.values || []).map((v, i) => (
              <div key={i} className="rounded-lg border border-brand-neutral/50 p-4 space-y-2">
                <p className="text-xs font-bold text-brand-orange">Valor {i + 1}</p>
                <input
                  className={inputClass}
                  placeholder="Título"
                  value={v.title || ''}
                  onChange={(e) => {
                    const values = [...form.values]
                    values[i] = { ...values[i], title: e.target.value }
                    setForm({ ...form, values })
                  }}
                />
                <textarea
                  className={inputClass}
                  rows={2}
                  placeholder="Descripción"
                  value={v.text || ''}
                  onChange={(e) => {
                    const values = [...form.values]
                    values[i] = { ...values[i], text: e.target.value }
                    setForm({ ...form, values })
                  }}
                />
              </div>
            ))}
          </>
        )}

        {key === 'servicios' && (
          <>
            <Field label="Etiqueta superior (eyebrow)">
              <input className={inputClass} value={form.eyebrow || ''} onChange={(e) => setForm({ ...form, eyebrow: e.target.value })} />
            </Field>
            <Field label="Título de la página">
              <input className={inputClass} value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </Field>
            <Field label="Subtítulo">
              <textarea className={inputClass} rows={2} value={form.subtitle || ''} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
            </Field>
            <HeroImageField
              label="Imagen hero"
              hint="Cabecera del listado de servicios."
              value={form.heroImage || ''}
              onChange={(heroImage) => setForm({ ...form, heroImage })}
            />
          </>
        )}

        {key === 'contacto' && (
          <>
            <HeroImageField
              label="Imagen hero"
              hint="Cabecera de la página Contáctenos."
              value={form.heroImage || ''}
              onChange={(heroImage) => setForm({ ...form, heroImage })}
            />
            <Field label="Etiqueta superior (eyebrow)">
              <input className={inputClass} value={form.heroEyebrow || ''} onChange={(e) => setForm({ ...form, heroEyebrow: e.target.value })} />
            </Field>
            <Field label="Título de la página">
              <input className={inputClass} value={form.heroTitle || ''} onChange={(e) => setForm({ ...form, heroTitle: e.target.value })} />
            </Field>
            <Field label="Subtítulo de cabecera">
              <textarea className={inputClass} rows={2} value={form.heroSubtitle || ''} onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })} />
            </Field>
            <Field label="Teléfono">
              <input className={inputClass} value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </Field>
            <Field label="Correo">
              <input className={inputClass} value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </Field>
            <Field label="Horarios">
              <input className={inputClass} value={form.hours || ''} onChange={(e) => setForm({ ...form, hours: e.target.value })} />
            </Field>
            <Field label="Dirección">
              <textarea className={inputClass} rows={2} value={form.address || ''} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            </Field>
            <Field label="WhatsApp (solo números, con código país)">
              <input className={inputClass} value={form.whatsappNumber || ''} onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })} />
            </Field>
            <Field label="Mensaje WhatsApp (URL-encoded opcional)">
              <input className={inputClass} value={form.whatsappMessage || ''} onChange={(e) => setForm({ ...form, whatsappMessage: e.target.value })} />
            </Field>
            <Field
              label="Mapa Google (embed)"
              hint="En Google Maps: Compartir → Insertar un mapa. Pega el código HTML completo, la URL …/maps/embed?pb=… o el enlace normal del lugar (lo convertimos al guardar)."
            >
              <textarea
                className={inputClass}
                rows={3}
                value={form.mapsEmbedSrc || ''}
                onChange={(e) => setForm({ ...form, mapsEmbedSrc: e.target.value || null })}
              />
              {mapsEmbedInputHint(form.mapsEmbedSrc) && (
                <p className="mt-1 text-xs font-semibold text-amber-700">{mapsEmbedInputHint(form.mapsEmbedSrc)}</p>
              )}
              {form.mapsEmbedSrc && normalizeMapsEmbedSrc(form.mapsEmbedSrc) && (
                <p className="mt-2 text-xs text-green-700">Vista previa al guardar en la página Contáctenos.</p>
              )}
            </Field>
            <Field label="Enlace «Cómo llegar» (opcional)">
              <input className={inputClass} value={form.directionsUrl || ''} onChange={(e) => setForm({ ...form, directionsUrl: e.target.value })} />
            </Field>
          </>
        )}

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary" className="inline-flex">
            <Save size={18} /> Guardar cambios
          </Button>
          {saved && <span className="text-sm font-semibold text-green-600">Guardado ✓</span>}
        </div>
      </form>
    </div>
  )
}
