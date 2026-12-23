import { Link } from 'react-router-dom'
import { allComponents } from './all-components'

/** A slow, endless strip of component names. Pauses on hover. */
export function ComponentMarquee() {
  // The list is shown twice so the loop has no gap
  const loop = [...allComponents, ...allComponents]

  return (
    <section aria-label="Components" className="home-marquee relative mt-16 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <ul className="home-marquee-track flex w-max gap-3">
        {loop.map((item, index) => {
          const copy = index >= allComponents.length
          return (
            <li key={`${item.href}-${index}`} aria-hidden={copy || undefined}>
              <Link
                to={item.href}
                tabIndex={copy ? -1 : undefined}
                className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[color-mix(in_oklab,var(--color-surface-raised)_75%,transparent)] px-4 py-2 font-[family-name:var(--font-heading)] text-sm font-medium text-[var(--color-text-secondary)] backdrop-blur-md transition-colors hover:border-[var(--color-brand-400)] hover:text-[var(--color-brand-600)]"
              >
                {item.title}
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
