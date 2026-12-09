import { Icon } from '../ui/Icon'

const ENGINEERING_PRINCIPLES = [
  {
    title: 'Clean, consistent code',
    description: 'Small, reusable components with predictable behavior.',
    icon: 'code',
  },
  {
    title: 'Responsive by design',
    description: 'Layouts adapt smoothly from mobile screens to desktop.',
    icon: 'layers',
  },
  {
    title: 'Accessible experiences',
    description: 'Semantic structure, keyboard support, and clear focus states.',
    icon: 'accessibility',
  },
  {
    title: 'Performance first',
    description: 'Lean interfaces that feel fast and keep users in flow.',
    icon: 'gauge',
  },
  {
    title: 'Built to evolve',
    description: 'Maintainable foundations ready for continuous improvement.',
    icon: 'refresh',
  },
]

export function Container4Standards() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-sciqus-950 via-sciqus-800 to-sciqus-600 p-4 text-white sm:p-5">
        <div className="relative z-10 max-w-[68%]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-fuchsia-200">
            How we build
          </p>
          <h3 className="mt-1 font-display text-lg font-bold leading-tight sm:text-xl">
            Thoughtful engineering, by default.
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-white/75">
            Quality is part of every decision, from first sketch to release.
          </p>
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 160 140"
          className="absolute -bottom-3 -right-2 h-32 w-36 text-white/80 sm:h-36 sm:w-40"
          fill="none"
        >
          <rect x="22" y="24" width="100" height="72" rx="8" fill="#260830" stroke="currentColor" strokeOpacity=".55" />
          <path d="M22 40h100" stroke="currentColor" strokeOpacity=".35" />
          <circle cx="32" cy="32" r="2" fill="#D8A3EA" />
          <circle cx="40" cy="32" r="2" fill="#D8A3EA" fillOpacity=".7" />
          <path d="m52 61-9 8 9 8m16-16 9 8-9 8m9 11 8-22" stroke="#E9CCF3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M58 110h28m-14-14v14m-21 8h56" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <circle cx="125" cy="100" r="19" fill="#7F28A3" stroke="#E9CCF3" strokeWidth="2" />
          <path d="m117 100 5 5 10-11" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-16 h-36 w-36 rounded-full border border-white/10"
        />
      </div>

      <ul className="grid flex-1 gap-2 sm:grid-cols-2">
        {ENGINEERING_PRINCIPLES.map((principle) => (
          <li
            key={principle.title}
            className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-white p-2.5 transition-colors hover:border-sciqus-200 hover:bg-sciqus-50/40"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sciqus-50 text-sciqus-700 ring-1 ring-inset ring-sciqus-100">
              <Icon name={principle.icon} className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-bold text-slate-900">
                {principle.title}
              </span>
              <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-600">
                {principle.description}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
