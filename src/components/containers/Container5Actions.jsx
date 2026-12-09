import { useState } from 'react'
import { Icon } from '../ui/Icon'

const ACTION_DETAILS = {
  services: {
    heading: 'Digital solutions, end to end',
    description:
      'From early product thinking through launch and ongoing improvement.',
    items: ['Product strategy & UX', 'Web application development', 'Cloud & SaaS platforms'],
  },
  contact: {
    heading: 'Start a conversation',
    description:
      'Tell us about your product, team, or next technical challenge.',
    email: 'info@sciqus.com',
  },
}

export function Container5Actions() {
  const [activeAction, setActiveAction] = useState('services')
  const details = ACTION_DETAILS[activeAction]

  return (
    <div className="flex flex-1 flex-col gap-4">
      <p className="text-sm leading-relaxed text-slate-600">
        Discover how Sciqus can help turn your next idea into a reliable digital product.
      </p>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setActiveAction('services')}
          aria-pressed={activeAction === 'services'}
          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700 sm:text-sm ${
            activeAction === 'services'
              ? 'bg-sciqus-700 text-white shadow-sm'
              : 'border border-sciqus-200 bg-white text-sciqus-800 hover:bg-sciqus-50'
          }`}
        >
          <Icon name="sparkles" className="h-4 w-4" />
          Explore Services
        </button>
        <button
          type="button"
          onClick={() => setActiveAction('contact')}
          aria-pressed={activeAction === 'contact'}
          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700 sm:text-sm ${
            activeAction === 'contact'
              ? 'bg-sciqus-700 text-white shadow-sm'
              : 'border border-sciqus-200 bg-white text-sciqus-800 hover:bg-sciqus-50'
          }`}
        >
          <Icon name="mousePointer" className="h-4 w-4" />
          Contact Us
        </button>
      </div>

      <div
        className="flex-1 rounded-xl border border-sciqus-100 bg-sciqus-50/70 p-4"
        aria-live="polite"
      >
        <h3 className="font-display text-sm font-bold text-slate-900">
          {details.heading}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          {details.description}
        </p>
        {details.items ? (
          <ul className="mt-3 space-y-2">
            {details.items.map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <Icon name="checkCircle" className="h-4 w-4 shrink-0 text-sciqus-700" />
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <a
            href={`mailto:${details.email}?subject=${encodeURIComponent('Sciqus project inquiry')}`}
            className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg bg-white px-3 text-xs font-bold text-sciqus-800 ring-1 ring-sciqus-200 transition hover:bg-sciqus-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sciqus-700"
          >
            <Icon name="fileText" className="h-4 w-4" />
            {details.email}
          </a>
        )}
      </div>
    </div>
  )
}
