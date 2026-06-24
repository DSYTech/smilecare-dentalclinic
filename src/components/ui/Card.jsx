import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function Card({
  children,
  className,
  hover = false,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()

  const Component = hover && !prefersReducedMotion ? motion.div : 'div'
  const motionProps =
    hover && !prefersReducedMotion
      ? {
          whileHover: { y: -6 },
          transition: { duration: 0.25, ease: 'easeOut' },
        }
      : {}

  return (
    <Component
      className={cn(
        'rounded-2xl border border-border bg-card p-6 shadow-soft',
        hover && 'transition-shadow duration-300 hover:shadow-card-hover',
        className,
      )}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  )
}
