import SectionWrapper from '../layout/SectionWrapper'
import { TestimonialsColumn } from '../ui/testimonials-columns-1'
import { testimonials } from '../../data/testimonials'

const firstColumn = testimonials.slice(0, 3)
const secondColumn = testimonials.slice(3, 6)
const thirdColumn = testimonials.slice(6, 9)

export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials" ariaLabelledby="testimonials-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Patient Testimonials
        </p>
        <h2
          id="testimonials-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          What Our Patients Say
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body">
          Trusted by hundreds of patients for comfortable, modern, and
          professional dental care.
        </p>
      </div>

      <div className="mt-10 flex max-h-[740px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
        <TestimonialsColumn testimonials={firstColumn} duration={15} />
        <TestimonialsColumn
          testimonials={secondColumn}
          className="hidden md:block"
          duration={19}
        />
        <TestimonialsColumn
          testimonials={thirdColumn}
          className="hidden lg:block"
          duration={17}
        />
      </div>
    </SectionWrapper>
  )
}
