import { SidebarNav } from './SidebarNav'

/**
 * Persistent left-hand navigation rail visible only on desktop viewports (lg+).
 * Collapses away on tablet/mobile where MobileDrawer takes over.
 */
export function Sidebar({ activeSectionId, onNavigate }) {
  return (
    <aside
      aria-label="Desktop sidebar navigation"
      className="hidden lg:flex lg:w-72 lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200/80 lg:bg-white"
    >
      <div className="sticky top-16 h-[calc(100dvh-4rem)] overflow-y-auto p-4">
        <SidebarNav activeSectionId={activeSectionId} onNavigate={onNavigate} />
      </div>
    </aside>
  )
}
