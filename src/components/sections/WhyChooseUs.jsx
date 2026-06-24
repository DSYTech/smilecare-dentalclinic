import { Award, Cpu, HeartPulse, CalendarCheck } from 'lucide-react'
import SectionWrapper from '../layout/SectionWrapper'
import { cn } from '../../utils/cn'

const reasons = [
  {
    icon: Award,
    title: 'Experienced Dentists',
    description:
      'Board-certified specialists with years of expertise in cosmetic, restorative, and preventive dentistry.',
  },
  {
    icon: Cpu,
    title: 'Modern Equipment',
    description:
      'State-of-the-art digital imaging, laser dentistry, and precision tools for accurate, efficient care.',
  },
  {
    icon: HeartPulse,
    title: 'Pain-Free Treatments',
    description:
      'Gentle techniques and sedation options ensure every visit is comfortable and stress-free.',
  },
  {
    icon: CalendarCheck,
    title: 'Flexible Scheduling',
    description:
      'Evening and weekend appointments available to fit your busy lifestyle without compromise.',
  },
]

export default function WhyChooseUs() {
  return (
    <SectionWrapper
      id="about"
      ariaLabelledby="about-heading"
      className="bg-slate-50/80"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-secondary">
          Why Choose Us
        </p>
        <h2
          id="about-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          Care You Can Trust
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body">
          We combine clinical excellence with a warm, patient-first approach
          to deliver an exceptional dental experience every time.
        </p>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason) => {
          const Icon = reason.icon
          return (
            <li key={reason.title}>
              <div
                className={cn(
                  'group h-full rounded-2xl border border-border bg-card p-6 text-center shadow-soft sm:text-left',
                  'transition-all duration-300 ease-out',
                  'hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-card-hover',
                  'hover:ring-2 hover:ring-primary/10',
                )}
              >
                <span
                  className={cn(
                    'inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10',
                    'transition-all duration-300 ease-out',
                    'group-hover:scale-110 group-hover:bg-secondary/15',
                  )}
                >
                  <Icon
                    className="h-6 w-6 text-secondary transition-transform duration-300 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-heading">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {reason.description}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </SectionWrapper>
  )
}
