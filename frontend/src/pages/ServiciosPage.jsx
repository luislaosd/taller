import { Link } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import { useSiteContent } from '../context/SiteContentContext'
import { normalizeServiceCategories, servicesForCategory } from '../data/serviceCategories'

export default function ServiciosPage() {
  const { sections, activeServices } = useSiteContent()
  const page = sections.servicios || {}
  const categories = normalizeServiceCategories(sections.serviceCategories)

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        subtitle={page.subtitle}
        heroImage={page.heroImage}
        compact
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {categories.map((cat) => {
              const count = servicesForCategory(activeServices, cat.slug).length
              return (
                <Link
                  key={cat.id}
                  to={`/servicios/${cat.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-brand-neutral/40 transition hover:ring-brand-blue/40"
                >
                  <img
                    src={cat.heroImage}
                    alt=""
                    className="aspect-[16/9] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">{cat.navLabel}</p>
                    <h2 className="mt-2 text-2xl font-bold text-brand-blue group-hover:text-brand-orange transition">
                      {cat.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-text-body/80">{cat.subtitle}</p>
                    <p className="mt-4 text-sm font-bold text-brand-orange">
                      {count} {count === 1 ? 'servicio' : 'servicios'} →
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}