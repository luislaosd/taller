import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import { useSiteContent } from '../context/SiteContentContext'
import { getCategoryBySlug, servicesForCategory } from '../data/serviceCategories'
import ServiceListGrid from '../components/services/ServiceListGrid'
import NotFoundPage from './NotFoundPage'

export default function ServiciosCategoryPage() {
  const { slug: categorySlug } = useParams()
  const { sections, activeServices } = useSiteContent()
  const categories = sections.serviceCategories
  const category = getCategoryBySlug(categories, categorySlug)

  if (!category) {
    return <NotFoundPage message="Esta categoría de servicios no existe." />
  }

  const list = servicesForCategory(activeServices, category.slug)

  return (
    <>
      <PageHero
        eyebrow={category.eyebrow}
        title={category.title}
        subtitle={category.subtitle}
        heroImage={category.heroImage}
        compact
      />
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/servicios"
            className="text-sm font-semibold text-brand-blue hover:text-brand-orange transition"
          >
            ← Todos los servicios
          </Link>
        </div>
      </section>
      <section className="pb-16 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ServiceListGrid services={list} />
        </div>
      </section>
    </>
  )
}