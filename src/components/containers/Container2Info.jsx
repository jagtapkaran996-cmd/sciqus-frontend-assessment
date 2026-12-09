import { CONTAINER_2_OVERVIEW } from '../../data/contentData'
import { Icon } from '../ui/Icon'

/**
 * Container 2: Company Overview & Innovation Text Information Block
 */
export function Container2Info() {
  const { eyebrow, heading, summary, details, highlights, metrics } =
    CONTAINER_2_OVERVIEW

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sciqus-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sciqus-800 ring-1 ring-inset ring-sciqus-200">
          <span className="h-1.5 w-1.5 rounded-full bg-sciqus-700" aria-hidden="true" />
          {eyebrow}
        </span>

        <h3 className="font-display text-lg font-extrabold leading-snug text-slate-900 sm:text-xl">
          {heading}
        </h3>

        <p className="text-sm leading-relaxed text-slate-700">{summary}</p>
        <p className="text-xs leading-relaxed text-slate-500 sm:text-sm">
          {details}
        </p>
      </div>

      {/* Key innovation pillars */}
      <ul className="space-y-2.5" aria-label="Sciqus key capabilities">
        {highlights.map((item) => (
          <li
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3 transition-colors hover:border-sciqus-200 hover:bg-sciqus-50/40"
          >
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sciqus-700 text-white">
              <Icon name={item.icon} className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 sm:text-sm">
                {item.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {/* Summary highlight badges */}
      <dl className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-3.5">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg bg-slate-50 px-2.5 py-2 text-center"
          >
            <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {metric.label}
            </dt>
            <dd className="mt-0.5 text-xs font-bold text-sciqus-800">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
