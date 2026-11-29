import { useParams } from 'react-router-dom'
import { useSiteContent } from '../context/SiteContentContext'
import { getCategoryBySlug } from '../data/serviceCategories'
import ServiciosCategoryPage from './ServiciosCategoryPage'
import ServicioDetailPage from './ServicioDetailPage'

/** Resuelve /servicios/:slug entre categoría (subsección) o detalle de un servicio. */
export default function ServiciosSlugPage() {
  const { slug } = useParams()
  const { sections } = useSiteContent()
  const isCategory = Boolean(getCategoryBySlug(sections.serviceCategories, slug))

  if (isCategory) {
    return <ServiciosCategoryPage />
  }

  return <ServicioDetailPage />
}