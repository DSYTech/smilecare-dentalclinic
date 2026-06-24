import { motion, useReducedMotion } from 'framer-motion'
import Button from '../ui/Button'

export default function AppointmentCTA() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section aria-labelledby="cta-heading" className="section-padding">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="container-custom"
      >
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/5 via-card to-secondary/5 px-6 py-16 text-center shadow-card sm:px-12 sm:py-20">
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2
              id="cta-heading"
              className="text-3xl font-bold tracking-tight text-heading sm:text-4xl"
            >
              Ready For A Healthier Smile?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-body sm:text-lg">
              Take the first step toward the smile you deserve. Schedule your
              consultation with our friendly team today.
            </p>
            <div className="mt-8">
              <Button href="#contact" size="lg">
                Book Your Appointment
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
