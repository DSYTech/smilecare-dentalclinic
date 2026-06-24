import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import SectionWrapper from '../layout/SectionWrapper'
import Card from '../ui/Card'
import { testimonials } from '../../data/testimonials'
import { cn } from '../../utils/cn'

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'h-4 w-4',
            i < rating ? 'fill-amber-400 text-amber-400' : 'text-border',
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

function TestimonialCard({ testimonial }) {
  return (
    <Card className="h-full">
      <StarRating rating={testimonial.rating} />
      <blockquote className="mt-4 text-sm leading-relaxed text-body">
        &ldquo;{testimonial.review}&rdquo;
      </blockquote>
      <div className="mt-6 flex items-center gap-3">
        <img
          src={testimonial.image}
          alt=""
          className="h-11 w-11 rounded-full object-cover"
          loading="lazy"
        />
        <p className="text-sm font-semibold text-heading">{testimonial.name}</p>
      </div>
    </Card>
  )
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const goTo = (index) => {
    setActiveIndex((index + testimonials.length) % testimonials.length)
  }

  return (
    <SectionWrapper id="testimonials" ariaLabelledby="testimonials-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Testimonials
        </p>
        <h2
          id="testimonials-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          What Our Patients Say
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body">
          Real stories from patients who trust SmileCare with their smiles.
        </p>
      </div>

      {/* Mobile carousel */}
      <div className="relative mt-12 lg:hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <TestimonialCard testimonial={testimonials[activeIndex]} />
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-heading transition-colors hover:bg-slate-50"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex gap-2" role="tablist" aria-label="Testimonial slides">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setActiveIndex(i)}
                className={cn(
                  'h-2.5 rounded-full transition-all min-w-[10px]',
                  i === activeIndex
                    ? 'w-6 bg-primary'
                    : 'w-2.5 bg-border hover:bg-primary/40',
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-heading transition-colors hover:bg-slate-50"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop grid */}
      <ul className="mt-12 hidden gap-6 lg:grid lg:grid-cols-2">
        {testimonials.map((testimonial) => (
          <li key={testimonial.id}>
            <TestimonialCard testimonial={testimonial} />
          </li>
        ))}
      </ul>
    </SectionWrapper>
  )
}
