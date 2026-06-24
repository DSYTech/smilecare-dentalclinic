import SectionWrapper from '../layout/SectionWrapper'
import { services } from '../../data/services'
import { cn } from '../../utils/cn'

export default function Services() {
  return (
    <SectionWrapper id="services" ariaLabelledby="services-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Our Services
        </p>
        <h2
          id="services-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          Comprehensive Dental Care
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body">
          From routine checkups to advanced cosmetic procedures, we offer a
          full range of premium dental services tailored to your needs.
        </p>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <li key={service.id}>
              <div
                className={cn(
                  'group h-full rounded-2xl border border-border bg-card p-6 shadow-soft',
                  'transition-all duration-300 ease-out',
                  'hover:-translate-y-2 hover:shadow-card-hover',
                )}
              >
                <span
                  className={cn(
                    'inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10',
                    'transition-transform duration-300 ease-out group-hover:scale-110',
                  )}
                >
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-heading">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {service.description}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </SectionWrapper>
  )
}
