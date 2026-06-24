import { useCallback, useRef, useState } from 'react'
import { GripVertical } from 'lucide-react'
import SectionWrapper from '../layout/SectionWrapper'
import { images } from '../../assets/images'
import { cn } from '../../utils/cn'

export default function BeforeAfter() {
  const containerRef = useRef(null)
  const [position, setPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const isPointerDown = useRef(false)

  const updatePosition = useCallback((clientX) => {
    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.min(100, Math.max(0, (x / rect.width) * 100))
    setPosition(percentage)
  }, [])

  const handlePointerDown = (e) => {
    isPointerDown.current = true
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    updatePosition(e.clientX)
  }

  const handleContainerPointerDown = (e) => {
    if (e.target.closest('[data-slider-handle]')) return
    isPointerDown.current = true
    setIsDragging(true)
    updatePosition(e.clientX)
  }

  const handlePointerMove = (e) => {
    if (!isPointerDown.current) return
    updatePosition(e.clientX)
  }

  const handlePointerUp = (e) => {
    isPointerDown.current = false
    setIsDragging(false)
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      setPosition((prev) => Math.max(0, prev - 5))
    } else if (e.key === 'ArrowRight') {
      setPosition((prev) => Math.min(100, prev + 5))
    }
  }

  return (
    <SectionWrapper
      id="before-after"
      ariaLabelledby="before-after-heading"
      className="bg-slate-50/80"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-secondary">
          Results
        </p>
        <h2
          id="before-after-heading"
          className="mt-3 text-3xl font-bold tracking-tight text-heading sm:text-4xl"
        >
          Before & After
        </h2>
        <p className="mt-4 text-base leading-relaxed text-body">
          Drag the slider to compare real patient transformations. Touch or use
          arrow keys for precise control.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl">
        <div
          ref={containerRef}
          className={cn(
            'relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card shadow-card select-none touch-none',
            isDragging ? 'cursor-ew-resize' : 'cursor-pointer',
          )}
          role="group"
          aria-label="Before and after comparison slider"
          onPointerDown={handleContainerPointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <img
            src={images.beforeAfter.after}
            alt="After dental treatment result"
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />

          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              clipPath: `inset(0 ${100 - position}% 0 0)`,
              transition: isDragging ? 'none' : 'clip-path 0.1s ease-out',
            }}
          >
            <img
              src={images.beforeAfter.before}
              alt="Before dental treatment"
              className="absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />
          </div>

          <div
            className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.3)]"
            style={{
              left: `${position}%`,
              transform: 'translateX(-50%)',
              transition: isDragging ? 'none' : 'left 0.1s ease-out',
            }}
            aria-hidden="true"
          />

          <button
            type="button"
            data-slider-handle
            className={cn(
              'absolute top-1/2 z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-primary text-white shadow-[0_4px_20px_rgba(14,165,233,0.4)] cursor-ew-resize touch-none',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              'hover:scale-105 active:scale-95 transition-transform duration-150',
            )}
            style={{
              left: `${position}%`,
              transition: isDragging ? 'none' : 'left 0.1s ease-out, transform 0.15s ease-out',
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onKeyDown={handleKeyDown}
            aria-label="Adjust before and after comparison"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            role="slider"
          >
            <GripVertical className="h-5 w-5" aria-hidden="true" />
          </button>

          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-heading/75 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
            Before
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-primary/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
            After
          </span>
        </div>
      </div>
    </SectionWrapper>
  )
}
