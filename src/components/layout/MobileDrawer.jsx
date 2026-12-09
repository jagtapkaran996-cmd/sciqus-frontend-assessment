import { useCallback, useEffect, useRef, useState } from 'react'
import { BRAND_INFO } from '../../data/contentData'
import { Icon } from '../ui/Icon'
import { SidebarNav } from './SidebarNav'

/**
 * Top-layer modal navigation drawer for mobile and tablet viewports.
 * Uses native <dialog> showModal() for focus management, Escape key dismissal,
 * and automatic background inertness, paired with slide-in/out transitions.
 */
export function MobileDrawer({ isOpen, onClose, activeSectionId, onNavigate }) {
  const dialogRef = useRef(null)
  const sheetRef = useRef(null)
  const closeTimeoutRef = useRef(null)
  const [entered, setEntered] = useState(false)

  const isVisible = isOpen && entered

  const finishClose = useCallback(() => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setEntered(false)
    const dialog = dialogRef.current
    if (dialog?.open) {
      dialog.close()
    }
    onClose()
  }, [onClose])

  const triggerAnimatedClose = useCallback(() => {
    setEntered(false)
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current)
    }
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    closeTimeoutRef.current = window.setTimeout(
      finishClose,
      prefersReducedMotion ? 0 : 280
    )
  }, [finishClose])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal()
      }
      const frame = requestAnimationFrame(() => {
        setEntered(true)
      })
      return () => cancelAnimationFrame(frame)
    }

    if (dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  // Auto-close mobile drawer if viewport expands to desktop breakpoint (1024px+)
  useEffect(() => {
    if (!isOpen) return
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    const handleBreakpointChange = (event) => {
      if (event.matches) {
        finishClose()
      }
    }
    mediaQuery.addEventListener('change', handleBreakpointChange)
    return () => mediaQuery.removeEventListener('change', handleBreakpointChange)
  }, [isOpen, finishClose])

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        window.clearTimeout(closeTimeoutRef.current)
      }
    }
  }, [])

  const handleBackdropClick = (event) => {
    if (sheetRef.current && !sheetRef.current.contains(event.target)) {
      triggerAnimatedClose()
    }
  }

  const handleCancel = (event) => {
    event.preventDefault()
    triggerAnimatedClose()
  }

  const handleNavSelect = (sectionId) => {
    onNavigate(sectionId)
    triggerAnimatedClose()
  }

  return (
    <dialog
      ref={dialogRef}
      id="mobile-nav-drawer"
      aria-label="Mobile navigation menu"
      onClick={handleBackdropClick}
      onCancel={handleCancel}
      className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-transparent p-0 backdrop:bg-transparent lg:hidden"
    >
      {/* Dimmed backdrop layer */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 bg-slate-950/50 backdrop-blur-[2px] transition-opacity duration-250 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Slide-out drawer sheet */}
      <div
        ref={sheetRef}
        className={`relative z-10 flex h-svh w-[min(20rem,84dvw)] flex-col bg-white shadow-2xl transition-transform duration-250 ease-out ${
          isVisible ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sciqus-700 to-violet-600 font-display text-base font-extrabold text-white">
              S
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-extrabold text-sciqus-800">
                {BRAND_INFO.name}
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                {BRAND_INFO.tagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={triggerAnimatedClose}
            aria-label="Close navigation menu"
            autoFocus
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-sciqus-300 hover:bg-sciqus-50 hover:text-sciqus-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <SidebarNav
            activeSectionId={activeSectionId}
            onNavigate={handleNavSelect}
          />
        </div>
      </div>
    </dialog>
  )
}
