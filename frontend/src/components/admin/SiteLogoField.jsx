import { useEffect, useState } from 'react'
import { Loader2, Upload } from 'lucide-react'
import { useCmsApi } from '../../config/apiConfig'
import { uploadAdminImage } from '../../services/cmsApi'
import { resolveMediaUrl } from '../../utils/mediaUrl'

const inputClass =
  'w-full rounded-lg border border-brand-neutral px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20'

export default function SiteLogoField({ value, onChange }) {
  const [uploading, setUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState(null)

  useEffect(() => {
    setPreviewUrl(null)
  }, [value])

  const previewSrc = previewUrl || resolveMediaUrl(value)

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!useCmsApi) {
      alert('Para subir el logo necesitás el sitio conectado a la API (producción o VITE_API_URL en local).')
      return
    }
    try {
      setUploading(true)
      const { path, url } = await uploadAdminImage(file, 'logos')
      onChange(path)
      setPreviewUrl(url || resolveMediaUrl(path))
    } catch (err) {
      alert(err.message || 'Error al subir el logo.')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  return (
    <div className="rounded-lg border border-brand-neutral/30 bg-slate-50/80 p-4">
      <label className="block text-sm font-semibold text-brand-blue">Logo del sitio</label>
      <p className="mb-2 text-xs text-text-body/65">
        Se usa en el menú, pie de página, panel admin, login y favicon. Subí PNG/WebP con fondo transparente
        recomendado; en pantalla se ajusta solo al tamaño del layout.
      </p>
      <input
        className={inputClass}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tras subir: ruta en storage o /logo_home.png en maqueta"
      />
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-brand-blue hover:text-brand-orange">
          {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
          {uploading ? 'Subiendo…' : 'Subir logo'}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
            className="hidden"
            disabled={uploading}
            onChange={handleFile}
          />
        </label>
        {value ? (
          <button
            type="button"
            className="text-xs font-semibold text-text-body/60 hover:text-red-600"
            onClick={() => onChange('')}
          >
            Quitar logo
          </button>
        ) : null}
      </div>
      {previewSrc ? (
        <div className="mt-4 flex items-center justify-start rounded-lg border border-brand-neutral/40 bg-white px-4 py-3">
          <img
            src={previewSrc}
            alt="Vista previa del logo"
            className="h-14 w-auto max-w-[240px] object-contain object-left sm:h-16"
          />
        </div>
      ) : (
        <p className="mt-3 text-xs text-text-body/55">Sin vista previa. Subí un archivo o indicá una ruta pública.</p>
      )}
    </div>
  )
}