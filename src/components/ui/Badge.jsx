import { cn } from '../../utils/cn'

export default function Badge({ children, className, icon: Icon }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-heading shadow-soft',
        className,
      )}
    >
      {Icon && <Icon className="h-4 w-4 text-primary" aria-hidden="true" />}
      {children}
    </span>
  )
}
