import { BRAND_INFO, SIDEBAR_NAV_ITEMS } from '../../data/contentData'
import { Icon } from '../ui/Icon'

/**
 * Sticky top header featuring Sciqus branding, active section pill on desktop,
 * and the mobile/tablet hamburger menu trigger.
 */
export function Header({ isDrawerOpen, onOpenDrawer, activeSectionId }) {
  const activeItem =
    SIDEBAR_NAV_ITEMS.find((item) => item.id === activeSectionId) ??
    SIDEBAR_NAV_ITEMS[0]

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-sciqus-300 hover:bg-sciqus-50 hover:text-sciqus-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700 active:scale-95 lg:hidden"
          >
            <Icon name="menu" className="h-5 w-5" />
          </button>

          <a
            href="#container-1"
            className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sciqus-700 to-violet-600 font-display text-lg font-extrabold tracking-tight text-white shadow-sm">
              S
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block font-display text-base font-extrabold tracking-tight text-sciqus-800 sm:text-lg">
                {BRAND_INFO.name}
              </span>
              <span className="block truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                {BRAND_INFO.tagline}
              </span>
            </span>
          </a>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-600">
            <span className="h-2 w-2 rounded-full bg-sciqus-600" aria-hidden="true" />
            <span>Active:</span>
            <span className="font-semibold text-slate-900">{activeItem.label}</span>
          </div>

          <span className="inline-flex items-center rounded-full bg-sciqus-50 px-3 py-1.5 text-xs font-semibold text-sciqus-800 ring-1 ring-inset ring-sciqus-200">
            <span className="hidden md:inline">{BRAND_INFO.portalTitle}</span>
            <span className="md:hidden">Portal</span>
          </span>
        </div>
      </div>
    </header>
  )
}
