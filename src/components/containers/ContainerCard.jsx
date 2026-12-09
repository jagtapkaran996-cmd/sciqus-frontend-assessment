/**
 * Reusable accessible card container framing each of the six mandatory
 * assignment sections with consistent spacing, borders, and scroll anchors.
 */
export function ContainerCard({
  id,
  number,
  title,
  specType,
  className = '',
  children,
}) {
  const headingId = `${id}-heading`

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-20 flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-shadow hover:shadow-sm ${className}`}
    >
      <div className="space-y-2 border-b border-slate-100 bg-slate-50/70 px-4 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex h-6 shrink-0 items-center rounded-md bg-sciqus-700 px-2.5 text-[11px] font-bold tracking-wide text-white tabular-nums">
            Container {number}
          </span>
          <span className="inline-flex shrink-0 items-center rounded-full border border-sciqus-200 bg-sciqus-50 px-2.5 py-0.5 text-[11px] font-semibold text-sciqus-800">
            {specType}
          </span>
        </div>

        <h2
          id={headingId}
          className="font-display text-base font-bold leading-snug text-slate-900 sm:text-lg"
        >
          {title}
        </h2>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-6">{children}</div>
    </section>
  )
}
