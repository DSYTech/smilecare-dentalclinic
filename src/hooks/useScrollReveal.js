import { useRef } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const isInView = useInView(ref, {
    once: true,
    margin: '-80px',
    ...options,
  })

  return {
    ref,
    isInView: prefersReducedMotion ? true : isInView,
    prefersReducedMotion,
  }
}
