import Button from '../ui/Button'

export default function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 p-3 shadow-[0_-4px_24px_rgba(15,23,42,0.08)] backdrop-blur-md lg:hidden">
      <Button href="#contact" size="lg" className="w-full">
        Book Appointment
      </Button>
    </div>
  )
}
