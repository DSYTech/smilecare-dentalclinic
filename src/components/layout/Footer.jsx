import { Smile, Phone, Mail, MapPin, Clock } from 'lucide-react'

const footerLinks = {
  Quick: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Doctors', href: '#doctors' },
  ],
  Services: [
    { label: 'Teeth Whitening', href: '#services' },
    { label: 'Dental Implants', href: '#services' },
    { label: 'Braces & Aligners', href: '#services' },
    { label: 'Pediatric Care', href: '#services' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container-custom section-padding !py-12 sm:!py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 no-underline">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Smile className="h-5 w-5 text-primary" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold text-heading">
                Smile<span className="text-primary">Care</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-body">
              Premium dental care with a gentle touch. We are committed to
              helping you achieve a healthier, more confident smile.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-heading">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-body transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-heading">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-body">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a href="tel:+15551234567" className="hover:text-primary">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a href="mailto:hello@smilecare.com" className="hover:text-primary">
                  hello@smilecare.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>123 Wellness Blvd, Suite 200, San Francisco, CA 94102</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  Mon – Fri: 8:00 AM – 6:00 PM
                  <br />
                  Sat: 9:00 AM – 2:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-body">
            &copy; {new Date().getFullYear()} SmileCare Dental Clinic. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-sm text-body">
            <a href="#" className="hover:text-primary">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
