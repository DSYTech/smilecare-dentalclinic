import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../utils/cn'

const variants = {
  primary:
    'bg-primary text-white hover:bg-sky-600 shadow-sm hover:shadow-md',
  secondary:
    'bg-white text-heading border border-border hover:border-primary/30 hover:bg-slate-50',
  ghost: 'bg-transparent text-primary hover:bg-primary/5',
}

const sizes = {
  sm: 'px-4 py-2 text-sm min-h-[44px]',
  md: 'px-6 py-3 text-base min-h-[44px]',
  lg: 'px-8 py-3.5 text-base min-h-[48px]',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  href,
  onClick,
  type = 'button',
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 cursor-pointer',
    variants[variant],
    sizes[size],
    className,
  )

  const motionProps = prefersReducedMotion
    ? {}
    : { whileTap: { scale: 0.97 }, whileHover: { scale: 1.02 } }

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        {...motionProps}
        {...props}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  )
}
