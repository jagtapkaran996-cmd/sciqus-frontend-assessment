import { useEffect, useState } from 'react'
import { Container1Carousel } from './components/containers/Container1Carousel'
import { Container2Info } from './components/containers/Container2Info'
import { Container3Gallery } from './components/containers/Container3Gallery'
import { Container4Standards } from './components/containers/Container4Standards'
import { Container5Actions } from './components/containers/Container5Actions'
import { Container6ProductStream } from './components/containers/Container6ProductStream'
import { ContainerCard } from './components/containers/ContainerCard'
import { AppShell } from './components/layout/AppShell'
import { BRAND_INFO, CONTAINER_SHELLS } from './data/contentData'

const CONTAINER_COMPONENTS = {
  'container-1': Container1Carousel,
  'container-2': Container2Info,
  'container-3': Container3Gallery,
  'container-4': Container4Standards,
  'container-5': Container5Actions,
  'container-6': Container6ProductStream,
}

function App() {
  const [activeSectionId, setActiveSectionId] = useState(CONTAINER_SHELLS[0].id)

  useEffect(() => {
    const sections = CONTAINER_SHELLS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <AppShell
      activeSectionId={activeSectionId}
      onNavigate={(sectionId) => setActiveSectionId(sectionId)}
    >
      {/* Top workspace summary banner */}
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sciqus-700">
            {BRAND_INFO.name} • {BRAND_INFO.tagline}
          </p>
          <h1 className="mt-1 font-display text-[clamp(1.375rem,1.1rem+1.2vw,1.875rem)] font-extrabold tracking-tight text-slate-900">
            {BRAND_INFO.portalTitle}
          </h1>
        </div>
        <p className="text-xs font-medium text-slate-500 sm:text-sm">
          Responsive Layout Shell • 6 Structured Containers
        </p>
      </div>

      {/* Responsive 12-column desktop / 2-column tablet / 1-column mobile grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        {CONTAINER_SHELLS.map((container) => {
          const ContainerContent = CONTAINER_COMPONENTS[container.id]

          return (
            <ContainerCard
              key={container.id}
              id={container.id}
              number={container.number}
              title={container.title}
              specType={container.specType}
              className={container.gridClass}
            >
              <ContainerContent />
            </ContainerCard>
          )
        })}
      </div>
    </AppShell>
  )
}

export default App
