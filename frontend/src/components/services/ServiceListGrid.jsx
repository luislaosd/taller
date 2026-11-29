import { Link } from 'react-router-dom'

export default function ServiceListGrid({ services }) {
  if (!services.length) {
    return (
      <p className="rounded-xl bg-white px-6 py-10 text-center text-sm text-text-body/70 ring-1 ring-brand-neutral/40">
        No hay servicios publicados en esta categoría por ahora.
      </p>
    )
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {services.map((service) => (
        <article
          key={service.id}
          className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-brand-neutral/40 transition hover:ring-brand-blue/30"
        >
          <Link to={`/servicios/${service.slug}`} className="block overflow-hidden">
            <img
              src={service.image}
              alt=""
              className="aspect-[16/9] w-full object-cover transition hover:scale-[1.02]"
            />
          </Link>
          <div className="flex flex-1 flex-col p-6">
            <h2 className="text-xl font-bold text-brand-blue">
              <Link to={`/servicios/${service.slug}`} className="hover:text-brand-orange transition">
                {service.title}
              </Link>
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-text-body/80">{service.excerpt}</p>
            <Link
              to={`/servicios/${service.slug}`}
              className="mt-4 text-sm font-bold text-brand-orange hover:underline"
            >
              Ver detalle →
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}