import { useState, useEffect } from 'react'
import { Menu, X, Smile } from 'lucide-react'
import { cn } from '../../utils/cn'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleNavClick = () => setIsOpen(false)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled
          ? 'border-b border-border bg-card/95 shadow-soft backdrop-blur-md'
          : 'bg-transparent',
      )}
    >
      <nav
        className="container-custom flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="flex items-center gap-2 text-heading no-underline"
          onClick={handleNavClick}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Smile className="h-5 w-5 text-primary" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold tracking-tight">
            Smile<span className="text-primary">Care</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-medium text-body transition-colors hover:bg-slate-100 hover:text-heading min-h-[44px] inline-flex items-center"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-600 lg:inline-flex min-h-[44px] items-center"
        >
          Book Appointment
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-heading lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-0 top-16 z-40 bg-card/98 backdrop-blur-lg transition-all duration-300 lg:hidden',
          isOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0',
        )}
        aria-hidden={!isOpen}
      >
        <ul className="flex flex-col gap-1 px-4 py-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium text-heading transition-colors hover:bg-slate-100"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href="#contact"
              onClick={handleNavClick}
              className="flex min-h-[48px] items-center justify-center rounded-full bg-primary px-6 text-base font-semibold text-white"
            >
              Book Appointment
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
