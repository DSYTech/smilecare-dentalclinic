import { motion, useReducedMotion } from 'framer-motion'
import SectionWrapper from '../layout/SectionWrapper'
import { treatmentSteps } from '../../data/treatmentSteps'
import { cn } from '../../utils/cn'

export default function TreatmentProcess() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionWrapper ariaLabelledby="process-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Our Process
        </p>
        <h2
          id="process-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          Your Journey To A Healthier Smile
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body">
          A clear, comfortable path from your first visit to lasting results.
        </p>
      </div>

      <ol className="relative mt-16 lg:mt-20">
        {/* Desktop timeline line */}
        <div
          className="absolute left-0 right-0 top-8 hidden h-0.5 bg-gradient-to-r from-primary/20 via-primary to-secondary/20 lg:block"
          aria-hidden="true"
        />

        <ul className="grid gap-10 lg:grid-cols-4 lg:gap-6">
          {treatmentSteps.map((step, index) => {
            const Icon = step.icon
            const ItemWrapper = prefersReducedMotion ? 'li' : motion.li
            const motionProps = prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 24 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, margin: '-60px' },
                  transition: { duration: 0.5, delay: index * 0.12, ease: 'easeOut' },
                }

            return (
              <ItemWrapper
                key={step.id}
                {...motionProps}
                className="relative flex lg:flex-col lg:items-center lg:text-center"
              >
                {/* Mobile vertical line */}
                {index < treatmentSteps.length - 1 && (
                  <div
                    className="absolute left-6 top-14 h-[calc(100%+2.5rem)] w-0.5 bg-gradient-to-b from-primary/40 to-secondary/20 lg:hidden"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10 flex shrink-0 items-start gap-5 lg:flex-col lg:items-center lg:gap-4">
                  <span
                    className={cn(
                      'flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-card text-primary shadow-soft',
                      'ring-4 ring-background lg:h-16 lg:w-16',
                    )}
                  >
                    <Icon className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden="true" />
                  </span>

                  <div className="pb-2 lg:pb-0">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Step {step.id}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-heading">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-body lg:mt-3">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ItemWrapper>
            )
          })}
        </ul>
      </ol>
    </SectionWrapper>
  )
}
