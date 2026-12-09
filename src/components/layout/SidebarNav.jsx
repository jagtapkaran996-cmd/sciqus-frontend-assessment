import { BRAND_INFO, SIDEBAR_NAV_ITEMS } from '../../data/contentData'
import { Icon } from '../ui/Icon'

/**
 * Shared navigation list rendered inside both the desktop Sidebar
 * and the mobile slide-out drawer to ensure consistent UX.
 */
export function SidebarNav({ activeSectionId, onNavigate }) {
  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <nav aria-label="Primary sections" className="space-y-1.5">
        <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Layout Sections
        </p>
        <ul className="space-y-1">
          {SIDEBAR_NAV_ITEMS.map((item) => {
            const isActive = activeSectionId === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => onNavigate(item.id)}
                  className={`group flex min-h-11 items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700 ${
                    isActive
                      ? 'bg-sciqus-50 text-sciqus-800 ring-1 ring-sciqus-200 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isActive
                          ? 'bg-sciqus-700 text-white'
                          : 'bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-sciqus-700'
                      }`}
                    >
                      <Icon name={item.icon} className="h-4 w-4" />
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </span>
                  <span
                    className={`ml-2 rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                      isActive
                        ? 'bg-sciqus-700 text-white'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200/70'
                    }`}
                  >
                    {item.badge}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="rounded-2xl border border-sciqus-100 bg-gradient-to-br from-sciqus-50 via-white to-violet-50 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-sciqus-800">
          <Icon name="sparkles" className="h-4 w-4 text-sciqus-700" />
          <span>{BRAND_INFO.assessmentLabel}</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
          Responsive layout shell adapting from a desktop sidebar grid to a
          single-column mobile drawer experience.
        </p>
      </div>
    </div>
  )
}
