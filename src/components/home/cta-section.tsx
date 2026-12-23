import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { docHref } from '@/config/navigation'

export function CtaSection() {
  return (
    <section className="relative isolate mt-16 overflow-hidden rounded-[var(--radius-2xl)] border border-[var(--color-brand-200)] bg-[color-mix(in_oklab,var(--color-surface-raised)_75%,transparent)] px-6 py-14 text-center sm:px-12">
      <div aria-hidden className="home-dots pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <h2 className="mx-auto max-w-2xl font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        Start from a layout, not a blank page.
      </h2>
      <p className="mx-auto mt-3 max-w-lg text-sm text-balance text-[var(--color-text-secondary)] sm:text-base">
        Dashboard, list, detail, form and Kanban, inside the real app shell.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link to={docHref('foundation', 'layout')}>
            See the layouts <ArrowRight size={16} />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to={docHref('overview', 'known-gaps')}>Known gaps</Link>
        </Button>
      </div>
    </section>
  )
}
