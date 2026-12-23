import { ArrowUpRight, Component, LayoutGrid, Palette } from 'lucide-react'
import { navigation } from '@/config/navigation'
import { allComponents } from './all-components'
import { ComponentSamples } from './component-samples'
import { SpotlightCard } from './spotlight-card'

const swatches = ['50', '100', '200', '300', '400', '500', '700', '800', '900']
const iconBox = 'mb-5 flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-brand-50)] text-[var(--color-brand-600)]'

function CardHeading({ title, count, description }: { title: string; count: number; description: string }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold">{title}</h2>
        <ArrowUpRight
          size={18}
          className="shrink-0 text-[var(--color-text-muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-brand-500)]"
        />
      </div>
      <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
        <span className="font-semibold text-[var(--color-text-primary)]">{count}</span> {description}
      </p>
    </>
  )
}

export function BentoSection() {
  const overview = navigation.find((section) => section.id === 'overview')
  const foundation = navigation.find((section) => section.id === 'foundation')
  if (!overview || !foundation) return null

  return (
    <section className="mt-16 grid gap-4 lg:grid-cols-3">
      <SpotlightCard to="/docs/components" className="lg:col-span-2 lg:row-span-2">
        <span className={iconBox}>
          <Component size={24} />
        </span>
        <CardHeading title="Components" count={allComponents.length} description="base and shared, each with a live preview and source" />
        <ul className="mt-6 flex flex-wrap gap-2">
          {allComponents.slice(0, 18).map((item) => (
            <li key={item.href} className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)]">
              {item.title}
            </li>
          ))}
          <li className="rounded-full px-2 py-1 text-xs text-[var(--color-text-muted)]">+{allComponents.length - 18} more</li>
        </ul>
        <ComponentSamples />
      </SpotlightCard>

      <SpotlightCard to="/docs/foundation">
        <span className={iconBox}>
          <Palette size={24} />
        </span>
        <CardHeading title="Foundation" count={foundation.items.length} description="pages of tokens and layouts" />
        <div className="mt-5 flex h-8 overflow-hidden rounded-[var(--radius-md)]" aria-hidden>
          {swatches.map((step) => (
            <span key={step} className="flex-1" style={{ backgroundColor: `var(--color-brand-${step})` }} />
          ))}
        </div>
        <p className="mt-3 text-xs text-[var(--color-text-muted)]">{foundation.items.map((item) => item.title).join(' · ')}</p>
      </SpotlightCard>

      <SpotlightCard to="/docs/overview">
        <span className={iconBox}>
          <LayoutGrid size={24} />
        </span>
        <CardHeading title="Overview" count={overview.items.length} description="pages to start with" />
        <ul className="mt-5 space-y-1.5 text-sm text-[var(--color-text-secondary)]">
          {overview.items.map((item) => (
            <li key={item.slug} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand-400)]" />
              {item.title}
            </li>
          ))}
        </ul>
      </SpotlightCard>
    </section>
  )
}
