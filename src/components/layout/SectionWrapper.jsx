import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { useScrollReveal } from '../../hooks/useScrollReveal'

const variantStyles = {
  default: {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  scale: {
    hidden: { opacity: 0, y: 24, scale: 0.97 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
}

export default function SectionWrapper({
  id,
  children,
  className,
  ariaLabelledby,
  variant = 'default',
}) {
  const { ref, isInView, prefersReducedMotion } = useScrollReveal()
  const styles = variantStyles[variant] ?? variantStyles.default

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn('section-padding', className)}
    >
      <motion.div
        ref={ref}
        initial={prefersReducedMotion ? false : styles.hidden}
        animate={isInView ? styles.visible : styles.hidden}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="container-custom"
      >
        {children}
      </motion.div>
    </section>
  )
}
