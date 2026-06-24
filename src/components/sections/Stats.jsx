import { motion, useReducedMotion } from 'framer-motion'
import AnimatedCounter from '../ui/AnimatedCounter'
import { stats } from '../../data/stats'
import { cn } from '../../utils/cn'

export default function Stats() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section aria-label="Clinic statistics" className="border-y border-border bg-card">
      <div className="container-custom px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const CardWrapper = prefersReducedMotion ? 'li' : motion.li
            const motionProps = prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, margin: '-40px' },
                  transition: { duration: 0.5, delay: index * 0.1, ease: 'easeOut' },
                }

            return (
              <CardWrapper
                key={stat.label}
                {...motionProps}
                className={cn(
                  'group rounded-2xl border border-border bg-background p-5 text-center shadow-soft transition-all duration-300 sm:p-6',
                  !prefersReducedMotion &&
                    'hover:-translate-y-1 hover:border-primary/20 hover:shadow-card-hover',
                )}
              >
                <p className="text-2xl font-bold text-heading sm:text-3xl lg:text-4xl">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </p>
                <p className="mt-2 text-xs font-medium text-body sm:text-sm">
                  {stat.label}
                </p>
              </CardWrapper>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
