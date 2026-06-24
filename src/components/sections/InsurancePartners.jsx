import { motion, useReducedMotion } from 'framer-motion'
import SectionWrapper from '../layout/SectionWrapper'
import { insurancePartners } from '../../data/insurance'
import { cn } from '../../utils/cn'

function InsuranceLogo({ name }) {
  return (
    <svg
      viewBox="0 0 160 48"
      className="h-8 w-full max-w-[140px] text-body/70 transition-colors duration-300 group-hover:text-heading"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="158"
        height="46"
        rx="8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.3"
      />
      <text
        x="80"
        y="30"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
      >
        {name}
      </text>
    </svg>
  )
}

export default function InsurancePartners() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionWrapper ariaLabelledby="insurance-heading" className="bg-slate-50/80">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-secondary">
          Trusted Coverage
        </p>
        <h2
          id="insurance-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          Insurance Plans We Accept
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body">
          We work with leading insurance providers to make quality dental care
          accessible and affordable for you and your family.
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
        {insurancePartners.map((partner, index) => {
          const ItemWrapper = prefersReducedMotion ? 'li' : motion.li
          const motionProps = prefersReducedMotion
            ? {}
            : {
                initial: { opacity: 0, scale: 0.95 },
                whileInView: { opacity: 1, scale: 1 },
                viewport: { once: true, margin: '-40px' },
                transition: { duration: 0.4, delay: index * 0.08, ease: 'easeOut' },
              }

          return (
            <ItemWrapper key={partner.id} {...motionProps}>
              <div
                className={cn(
                  'group flex h-20 items-center justify-center rounded-xl border border-border bg-card px-4 shadow-soft transition-all duration-300 sm:h-24',
                  !prefersReducedMotion &&
                    'hover:-translate-y-1 hover:border-primary/20 hover:shadow-card-hover',
                )}
              >
                <InsuranceLogo name={partner.name} />
              </div>
            </ItemWrapper>
          )
        })}
      </ul>
    </SectionWrapper>
  )
}
