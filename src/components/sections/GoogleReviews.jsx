import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import SectionWrapper from '../layout/SectionWrapper'
import Card from '../ui/Card'
import { googleReviews } from '../../data/googleReviews'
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

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

function ReviewCard({ review }) {
  return (
    <Card className="h-full">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <GoogleIcon />
          <span className="text-xs font-medium text-body">Google Review</span>
        </div>
        <span className="text-xs text-body/70">{review.date}</span>
      </div>
      <StarRating rating={review.rating} />
      <blockquote className="mt-4 text-sm leading-relaxed text-body">
        &ldquo;{review.review}&rdquo;
      </blockquote>
      <p className="mt-6 text-sm font-semibold text-heading">{review.name}</p>
    </Card>
  )
}

export default function GoogleReviews() {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const goTo = useCallback((index) => {
    setActiveIndex((index + googleReviews.length) % googleReviews.length)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % googleReviews.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [prefersReducedMotion])

  return (
    <SectionWrapper id="google-reviews" ariaLabelledby="google-reviews-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Google Reviews
        </p>
        <h2
          id="google-reviews-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          Rated Highly By Our Patients
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body">
          See what patients are saying about their experience at SmileCare on Google.
        </p>
      </div>

      <div className="relative mx-auto mt-12 max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <ReviewCard review={googleReviews[activeIndex]} />
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-heading transition-colors hover:bg-slate-50"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex gap-2" role="tablist" aria-label="Review slides">
            {googleReviews.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={`Go to review ${i + 1}`}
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
            aria-label="Next review"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </SectionWrapper>
  )
}
