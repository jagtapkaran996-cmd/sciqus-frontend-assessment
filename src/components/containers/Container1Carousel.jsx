import { useCallback, useEffect, useRef, useState } from 'react'
import { CONTAINER_1_SLIDES } from '../../data/contentData'
import { Icon } from '../ui/Icon'

const AUTOPLAY_INTERVAL_MS = 4500

/**
 * Container 1: Featured Image Carousel
 * Supports automatic sliding, pause on hover/focus, manual play/pause,
 * Previous/Next arrows, clickable slide dots, and native touch scroll-snap.
 */
export function Container1Carousel() {
  const totalSlides = CONTAINER_1_SLIDES.length
  const [activeIndex, setActiveIndex] = useState(0)
  const [isUserPaused, setIsUserPaused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocusedWithin, setIsFocusedWithin] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  const trackRef = useRef(null)
  const ignoreScrollUntilRef = useRef(0)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => setPrefersReducedMotion(event.matches)
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  const scrollToSlide = useCallback(
    (targetIndex) => {
      const normalized = ((targetIndex % totalSlides) + totalSlides) % totalSlides
      setActiveIndex(normalized)

      const track = trackRef.current
      if (!track) return

      ignoreScrollUntilRef.current = Date.now() + 550
      track.scrollTo({
        left: normalized * track.clientWidth,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    },
    [prefersReducedMotion, totalSlides]
  )

  // Keep slide alignment crisp when viewport resizes
  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const observer = new ResizeObserver(() => {
      ignoreScrollUntilRef.current = Date.now() + 150
      track.scrollTo({
        left: activeIndex * track.clientWidth,
        behavior: 'auto',
      })
    })

    observer.observe(track)
    return () => observer.disconnect()
  }, [activeIndex])

  const isAutoplayPaused =
    isUserPaused || isHovered || isFocusedWithin || prefersReducedMotion

  useEffect(() => {
    if (isAutoplayPaused) return

    const timerId = window.setInterval(() => {
      scrollToSlide(activeIndex + 1)
    }, AUTOPLAY_INTERVAL_MS)

    return () => window.clearInterval(timerId)
  }, [activeIndex, isAutoplayPaused, scrollToSlide])

  const handleTrackScroll = () => {
    if (Date.now() < ignoreScrollUntilRef.current) return
    const track = trackRef.current
    if (!track || track.clientWidth === 0) return

    const nearest = Math.round(track.scrollLeft / track.clientWidth)
    if (nearest >= 0 && nearest < totalSlides && nearest !== activeIndex) {
      setActiveIndex(nearest)
    }
  }

  const handleTrackKeyDown = (event) => {
    if (event.target !== trackRef.current) return
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollToSlide(activeIndex + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollToSlide(activeIndex - 1)
    }
  }

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsFocusedWithin(false)
    }
  }

  const activeSlide = CONTAINER_1_SLIDES[activeIndex]

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Sciqus showcases"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocusedWithin(true)}
      onBlur={handleBlur}
      className="flex flex-1 flex-col justify-between gap-4"
    >
      {/* Visual viewport + overlaid Previous/Next controls */}
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
        {/* Top status overlays */}
        <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-slate-950/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm ring-1 ring-white/15">
            {activeSlide.category}
          </span>
          <span className="inline-flex items-center rounded-full bg-slate-950/70 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-white backdrop-blur-sm ring-1 ring-white/15">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(totalSlides).padStart(2, '0')}
          </span>
        </div>

        {/* Previous / Next controls (placed before track in DOM order) */}
        <div className="pointer-events-none absolute inset-x-2.5 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between sm:inset-x-3.5">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            aria-label="Previous slide"
            className="pointer-events-auto inline-flex h-10 w-10 sm:h-11 sm:w-11 touch-manipulation items-center justify-center rounded-full bg-slate-950/70 text-white shadow-md backdrop-blur-sm ring-1 ring-white/25 transition hover:bg-sciqus-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95"
          >
            <Icon name="chevronLeft" className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            aria-label="Next slide"
            className="pointer-events-auto inline-flex h-10 w-10 sm:h-11 sm:w-11 touch-manipulation items-center justify-center rounded-full bg-slate-950/70 text-white shadow-md backdrop-blur-sm ring-1 ring-white/25 transition hover:bg-sciqus-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95"
          >
            <Icon name="chevronRight" className="h-5 w-5" />
          </button>
        </div>

        {/* Scroll-snap horizontal track */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Showcase slides"
          onScroll={handleTrackScroll}
          onKeyDown={handleTrackKeyDown}
          className="scrollbar-none flex aspect-[16/10] max-h-[340px] w-full touch-pan-y snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700 sm:aspect-[16/9]"
        >
          {CONTAINER_1_SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${totalSlides}: ${slide.title}`}
              className="h-full w-full shrink-0 snap-center"
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="h-full w-full object-cover select-none"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Caption & slide indicators row */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div className="min-w-0 space-y-0.5">
          <h3 className="font-display text-sm font-bold text-slate-900 sm:text-base">
            {activeSlide.title}
          </h3>
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            {activeSlide.caption}
          </p>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
          {/* Slide dots with WCAG 24px+ touch hit area */}
          <nav aria-label="Choose a slide" className="flex items-center">
            {CONTAINER_1_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => scrollToSlide(index)}
                  aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group inline-flex h-7 min-w-7 touch-manipulation items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sciqus-700"
                >
                  <span
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-sciqus-700 ring-2 ring-sciqus-200'
                        : 'w-2.5 bg-slate-300 group-hover:bg-sciqus-400'
                    }`}
                  />
                </button>
              )
            })}
          </nav>

          {/* Autoplay pause/resume toggle */}
          <button
            type="button"
            onClick={() => setIsUserPaused((prev) => !prev)}
            aria-label={isUserPaused ? 'Resume autoplay' : 'Pause autoplay'}
            aria-pressed={isUserPaused}
            title={
              isAutoplayPaused
                ? isUserPaused
                  ? 'Autoplay paused — click to resume'
                  : 'Autoplay paused while interacting'
                : 'Autoplay active — click to pause'
            }
            className="inline-flex h-8 shrink-0 touch-manipulation items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition hover:border-sciqus-300 hover:bg-sciqus-50 hover:text-sciqus-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700"
          >
            <Icon
              name={isAutoplayPaused ? 'play' : 'pause'}
              className="h-3.5 w-3.5 text-sciqus-700"
            />
            <span>{isUserPaused ? 'Play' : 'Auto'}</span>
          </button>
        </div>
      </div>

      {/* Screen reader status announcement */}
      <p className="sr-only" role="status" aria-live="polite">
        Slide {activeIndex + 1} of {totalSlides}: {activeSlide.title}
      </p>
    </div>
  )
}
