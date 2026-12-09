import { useState } from 'react'
import { Header } from './Header'
import { MobileDrawer } from './MobileDrawer'
import { Sidebar } from './Sidebar'

/**
 * Top-level responsive application shell combining the sticky Header,
 * desktop Sidebar, mobile slide-out drawer, and scrollable main workspace.
 */
export function AppShell({ activeSectionId, onNavigate, children }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 flex flex-col">
      <Header
        isDrawerOpen={isDrawerOpen}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        activeSectionId={activeSectionId}
      />

      <div className="mx-auto flex w-full max-w-[1600px] flex-1">
        <Sidebar activeSectionId={activeSectionId} onNavigate={onNavigate} />

        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeSectionId={activeSectionId}
        onNavigate={onNavigate}
      />
    </div>
  )
}
