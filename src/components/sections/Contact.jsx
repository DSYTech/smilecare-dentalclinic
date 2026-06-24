import { useForm } from 'react-hook-form'
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import SectionWrapper from '../layout/SectionWrapper'
import Button from '../ui/Button'
import Card from '../ui/Card'
import { cn } from '../../utils/cn'

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(555) 123-4567',
    href: 'tel:+15551234567',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@smilecare.com',
    href: 'mailto:hello@smilecare.com',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: '123 Wellness Blvd, Suite 200, San Francisco, CA 94102',
  },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 800))
    console.log('Form submitted:', data)
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <SectionWrapper id="contact" ariaLabelledby="contact-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Contact Us
        </p>
        <h2
          id="contact-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          Get In Touch
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body">
          Have a question or ready to schedule? We would love to hear from you.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <ul className="space-y-4">
            {contactInfo.map((item) => {
              const Icon = item.icon
              const content = (
                <Card className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-heading">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm text-body">{item.value}</p>
                  </div>
                </Card>
              )

              return (
                <li key={item.label}>
                  {item.href ? (
                    <a href={item.href} className="block no-underline">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </li>
              )
            })}
          </ul>

          <div className="mt-6 overflow-hidden rounded-2xl border border-border shadow-soft">
            <iframe
              title="SmileCare Dental Clinic location map"
              src="https://maps.google.com/maps?q=San+Francisco+CA&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-56 w-full border-0 sm:h-64"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <Card>
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle
                className="h-12 w-12 text-secondary"
                aria-hidden="true"
              />
              <p className="mt-4 text-lg font-semibold text-heading">
                Message Sent!
              </p>
              <p className="mt-2 text-sm text-body">
                Thank you for reaching out. We will get back to you shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5"
              noValidate
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-heading"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  className={cn(
                    'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading transition-colors placeholder:text-body/60 focus:border-primary focus:outline-none min-h-[48px]',
                    errors.name && 'border-red-400',
                  )}
                  placeholder="John Doe"
                  {...register('name', { required: 'Name is required' })}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500" role="alert">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-heading"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  className={cn(
                    'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading transition-colors placeholder:text-body/60 focus:border-primary focus:outline-none min-h-[48px]',
                    errors.email && 'border-red-400',
                  )}
                  placeholder="john@example.com"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Enter a valid email',
                    },
                  })}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500" role="alert">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-medium text-heading"
                >
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading transition-colors placeholder:text-body/60 focus:border-primary focus:outline-none min-h-[48px]"
                  placeholder="(555) 000-0000"
                  {...register('phone')}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-heading"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className={cn(
                    'w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading transition-colors placeholder:text-body/60 focus:border-primary focus:outline-none',
                    errors.message && 'border-red-400',
                  )}
                  placeholder="Tell us about your dental needs..."
                  {...register('message', { required: 'Message is required' })}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500" role="alert">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          )}
        </Card>
      </div>
    </SectionWrapper>
  )
}
