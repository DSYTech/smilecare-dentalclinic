import { MessageCircle } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/15551234567"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={cn(
        'fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 lg:bottom-6',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]',
      )}
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  )
}
