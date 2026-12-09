import { useState } from 'react'
import { CONTAINER_1_SLIDES } from '../../data/contentData'
import { Icon } from '../ui/Icon'

export function Container3Gallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const totalSlides = CONTAINER_1_SLIDES.length
  const activeSlide = CONTAINER_1_SLIDES[activeIndex]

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
      aria-label="Digital solutions gallery"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="flex flex-1 flex-col gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700"
    >
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
        <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
          <span className="rounded-full bg-slate-950/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            {activeSlide.category}
          </span>
          <span
            className="rounded-full bg-slate-950/70 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-white backdrop-blur-sm"
            aria-label={`Slide ${activeIndex + 1} of ${totalSlides}`}
          >
            {String(activeIndex + 1).padStart(2, '0')}/
            {String(totalSlides).padStart(2, '0')}
          </span>
        </div>

        <div className="pointer-events-none absolute inset-x-2 top-1/2 z-10 flex -translate-y-1/2 justify-between sm:inset-x-3">
          <button
            type="button"
            onClick={() => moveSlide(-1)}
            aria-label="Previous solution"
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white ring-1 ring-white/30 transition hover:bg-sciqus-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95"
          >
            <Icon name="chevronLeft" className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => moveSlide(1)}
            aria-label="Next solution"
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white ring-1 ring-white/30 transition hover:bg-sciqus-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95"
          >
            <Icon name="chevronRight" className="h-5 w-5" />
          </button>
        </div>

        <div
          className="flex aspect-[16/10] max-h-[330px] transition-transform duration-500 ease-out motion-reduce:transition-none sm:aspect-[16/9]"
          style={{
            width: `${totalSlides * 100}%`,
            transform: `translateX(-${(activeIndex * 100) / totalSlides}%)`,
          }}
        >
          {CONTAINER_1_SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${totalSlides}: ${slide.title}`}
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

      <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-sciqus-700">
          {activeSlide.category}
        </p>
        <h3 className="mt-1 font-display text-sm font-bold text-slate-900 sm:text-base">
          {activeSlide.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
          {activeSlide.caption}
        </p>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        Slide {activeIndex + 1} of {totalSlides}: {activeSlide.title}
      </p>
    </div>
  )
}
