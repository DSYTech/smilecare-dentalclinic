import { Phone, AlertCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import Button from '../ui/Button'

export default function EmergencyDentalCTA() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section aria-labelledby="emergency-heading" className="section-padding">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="container-custom"
      >
        <div className="relative overflow-hidden rounded-2xl border border-red-200/60 bg-gradient-to-r from-red-50 via-card to-slate-50 px-6 py-8 shadow-card sm:flex sm:items-center sm:justify-between sm:gap-8 sm:px-10 sm:py-10">
          <div className="flex items-start gap-4 sm:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="emergency-heading"
                className="text-xl font-bold tracking-tight text-heading sm:text-2xl"
              >
                Emergency Dental Care Available
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-body sm:text-base">
                Same-Day Appointments For Urgent Dental Problems
              </p>
            </div>
          </div>

          <div className="mt-6 shrink-0 sm:mt-0">
            <Button
              href="tel:+15551234567"
              size="lg"
              className="w-full bg-red-600 hover:bg-red-700 sm:w-auto"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
