import { useEffect, useState } from 'react'
import { CONTAINER_1_SLIDES } from '../../data/contentData'
import { Icon } from '../ui/Icon'

const PRODUCT_SLIDES = [
  {
    ...CONTAINER_1_SLIDES[0],
    label: 'Cloud products',
    detail: 'Scalable foundations for secure, dependable digital services.',
  },
  {
    ...CONTAINER_1_SLIDES[2],
    label: 'Responsive experiences',
    detail: 'Product interfaces that feel intuitive on every screen.',
  },
  {
    ...CONTAINER_1_SLIDES[1],
    label: 'Intelligent workflows',
    detail: 'Useful automation that turns data into better decisions.',
  },
]

const AUTOPLAY_INTERVAL_MS = 5000

export function Container6ProductStream() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(() =>
    typeof window !== 'undefined'
      ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )
  const activeSlide = PRODUCT_SLIDES[activeIndex]
  const totalSlides = PRODUCT_SLIDES.length

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handlePreferenceChange = (event) => {
      if (event.matches) setIsPlaying(false)
    }

    mediaQuery.addEventListener('change', handlePreferenceChange)
    return () => mediaQuery.removeEventListener('change', handlePreferenceChange)
  }, [])

  useEffect(() => {
    if (!isPlaying) return undefined

    const timerId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % totalSlides)
    }, AUTOPLAY_INTERVAL_MS)

    return () => window.clearInterval(timerId)
  }, [isPlaying, totalSlides])

  const moveSlide = (direction) => {
    setActiveIndex((current) => (current + direction + totalSlides) % totalSlides)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      moveSlide(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      moveSlide(1)
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Sciqus digital product stream"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="flex flex-1 flex-col gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700"
    >
      <div className="relative overflow-hidden rounded-xl bg-slate-950">
        <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between">
          <span className="rounded-full bg-slate-950/70 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
            {activeSlide.label}
          </span>
          <span className="rounded-full bg-slate-950/70 px-2.5 py-1 text-[10px] font-semibold tabular-nums text-white backdrop-blur-sm">
            {String(activeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </div>

        <div className="pointer-events-none absolute inset-x-2 top-1/2 z-10 flex -translate-y-1/2 justify-between">
          <button
            type="button"
            onClick={() => moveSlide(-1)}
            aria-label="Previous product"
            className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/75 text-white ring-1 ring-white/30 transition hover:bg-sciqus-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Icon name="chevronLeft" className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => moveSlide(1)}
            aria-label="Next product"
            className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/75 text-white ring-1 ring-white/30 transition hover:bg-sciqus-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Icon name="chevronRight" className="h-5 w-5" />
          </button>
        </div>

        <div
          className="flex aspect-[16/8] max-h-[260px] transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{
            width: `${totalSlides * 100}%`,
            transform: `translateX(-${(activeIndex * 100) / totalSlides}%)`,
          }}
        >
          {PRODUCT_SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${totalSlides}: ${slide.label}`}
              aria-hidden={index !== activeIndex}
              className="h-full shrink-0"
              style={{ width: `${100 / totalSlides}%` }}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                draggable={false}
                className="h-full w-full select-none object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h3 className="font-display text-sm font-bold text-slate-900">
            {activeSlide.title}
          </h3>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
            {activeSlide.detail}
          </p>
        </div>
        <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
          <nav className="flex items-center" aria-label="Choose a product slide">
            {PRODUCT_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${slide.label}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sciqus-700"
              >
                <span
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-6 bg-sciqus-700'
                      : 'w-2.5 bg-slate-300 hover:bg-sciqus-400'
                  }`}
                />
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setIsPlaying((playing) => !playing)}
            aria-label={isPlaying ? 'Pause autoplay' : 'Play autoplay'}
            aria-pressed={isPlaying}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition hover:border-sciqus-300 hover:bg-sciqus-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700"
          >
            <Icon
              name={isPlaying ? 'pause' : 'play'}
              className="h-3.5 w-3.5 text-sciqus-700"
            />
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        Product {activeIndex + 1} of {totalSlides}: {activeSlide.label}
      </p>
    </div>
  )
}
