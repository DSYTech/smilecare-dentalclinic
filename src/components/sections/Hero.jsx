import { motion, useReducedMotion } from 'framer-motion'
import { Star } from 'lucide-react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import { images } from '../../assets/images'

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-16"
      aria-labelledby="hero-heading"
    >
      <div className="container-custom section-padding">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-left"
          >
            <Badge icon={Star} className="mb-6">
              4.9★ Google Rating
            </Badge>

            <h1
              id="hero-heading"
              className="text-4xl font-bold leading-[1.1] tracking-tight text-heading sm:text-5xl lg:text-6xl"
            >
              Healthy Smiles.{' '}
              <span className="text-primary">Confident Lives.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-body sm:text-lg">
              Experience premium dental care in a calm, modern environment.
              Our expert team is dedicated to your comfort and your brightest
              smile.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button href="#contact" size="lg">
                Book Appointment
              </Button>
              <Button href="#services" variant="secondary" size="lg">
                View Services
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-card shadow-card">
              <img
                src={images.hero}
                alt="Professional dentist in a modern dental clinic"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>

            {!prefersReducedMotion && (
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-card p-4 shadow-card sm:-left-6"
              >
                <p className="text-2xl font-bold text-heading">15+</p>
                <p className="text-sm text-body">Years of Excellence</p>
              </motion.div>
            )}

            {prefersReducedMotion && (
              <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-card p-4 shadow-card sm:-left-6">
                <p className="text-2xl font-bold text-heading">15+</p>
                <p className="text-sm text-body">Years of Excellence</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
