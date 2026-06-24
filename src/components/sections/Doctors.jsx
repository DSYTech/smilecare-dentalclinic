import SectionWrapper from '../layout/SectionWrapper'
import Card from '../ui/Card'
import { doctors } from '../../data/doctors'

export default function Doctors() {
  return (
    <SectionWrapper id="doctors" ariaLabelledby="doctors-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Our Team
        </p>
        <h2
          id="doctors-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          Meet Our Doctors
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body">
          Our dedicated team of specialists brings expertise, compassion, and
          a commitment to excellence to every patient interaction.
        </p>
      </div>

      <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doctor) => (
          <li key={doctor.id}>
            <Card hover className="overflow-hidden p-0">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={doctor.image}
                  alt={`Portrait of ${doctor.name}`}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-heading">
                  {doctor.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {doctor.qualification}
                </p>
                <p className="mt-2 text-sm text-body">{doctor.experience}</p>
                <p className="mt-1 text-sm text-body">{doctor.specialty}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  )
}
