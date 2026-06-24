import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import SectionWrapper from '../layout/SectionWrapper'
import { faqs } from '../../data/faq'
import { cn } from '../../utils/cn'

function FAQItem({ faq, isOpen, onToggle }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      <button
        type="button"
        id={`faq-trigger-${faq.id}`}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${faq.id}`}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50/80 sm:px-6 sm:py-5"
      >
        <span className="text-sm font-semibold text-heading sm:text-base">
          {faq.question}
        </span>
        <ChevronDown
          className={cn(
            'h-5 w-5 shrink-0 text-primary transition-transform duration-300',
            isOpen && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${faq.id}`}
            role="region"
            aria-labelledby={`faq-trigger-${faq.id}`}
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <p className="border-t border-border px-5 pb-5 pt-3 text-sm leading-relaxed text-body sm:px-6 sm:pb-6">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null)

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <SectionWrapper id="faq" ariaLabelledby="faq-heading" className="bg-slate-50/80">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-secondary">
          FAQ
        </p>
        <h2
          id="faq-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          Frequently Asked Questions
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body">
          Find answers to common questions about our dental services and policies.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {faqs.map((faq) => (
          <FAQItem
            key={faq.id}
            faq={faq}
            isOpen={openId === faq.id}
            onToggle={() => handleToggle(faq.id)}
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
