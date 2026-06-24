import { useEffect, useState } from 'react'
import { useInView, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function AnimatedCounter({
  value,
  suffix = '',
  decimals = 0,
  duration = 2,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const prefersReducedMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(0)

  const spring = useSpring(0, {
    duration: prefersReducedMotion ? 0 : duration * 1000,
    bounce: 0,
  })

  const rounded = useTransform(spring, (latest) => {
    if (decimals > 0) {
      return latest.toFixed(decimals)
    }
    return Math.round(latest).toLocaleString()
  })

  useEffect(() => {
    if (isInView) {
      spring.set(value)
    }
  }, [isInView, spring, value])

  useEffect(() => {
    const unsubscribe = rounded.on('change', (v) => setDisplayValue(v))
    return () => unsubscribe()
  }, [rounded])

  if (prefersReducedMotion) {
    const formatted =
      decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString()
    return (
      <span ref={ref}>
        {formatted}
        {suffix}
      </span>
    )
  }

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  )
}
