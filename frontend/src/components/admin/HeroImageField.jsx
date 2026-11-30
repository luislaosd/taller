import { useEffect, useState } from 'react'
import { Loader2, Upload } from 'lucide-react'
import { useCmsApi } from '../../config/apiConfig'
import { uploadAdminImage } from '../../services/cmsApi'
import { resolveMediaUrl } from '../../utils/mediaUrl'

const inputClass =
  'w-full rounded-lg border border-brand-neutral px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20'

export default function HeroImageField({ label, hint, value, onChange }) {
  const [uploading, setUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState(null)
  const previewSrc = previewUrl || resolveMediaUrl(value)

  useEffect(() => {
    setPreviewUrl(null)
  }, [value])

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file || !useCmsApi) return
    try {
      setUploading(true)
      const { path, url } = await uploadAdminImage(file)
      onChange(path)
      setPreviewUrl(url || resolveMediaUrl(path))
    } catch (err) {
      alert(err.message || 'Error al subir la imagen.')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  return (
    <div>
      <label className="block text-sm font-semibold text-brand-blue">{label}</label>
      {hint && <p className="mb-1 text-xs text-text-body/60">{hint}</p>}
      <input
        className={`${inputClass} mt-1`}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/images/mock/hero.jpg"
      />
      {useCmsApi && (
        <label className="mt-2 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-brand-blue hover:text-brand-orange">
          {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
          {uploading ? 'Subiendo…' : 'Subir imagen'}
          <input type="file" accept="image/*" className="hidden" disabled={uploading} onChange={handleFile} />
        </label>
      )}
      {previewSrc && (
        <div className="mt-3 overflow-hidden rounded-lg border border-brand-neutral/40 bg-slate-100">
          <img src={previewSrc} alt="" className="max-h-40 w-full object-cover" />
        </div>
      )}
    </div>
  )
}