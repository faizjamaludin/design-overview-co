import { ArrowRight, HardHat } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ShortcutKey } from '@/components/layout/shortcut-key'
import { Button } from '@/components/ui/button'
import { docHref } from '@/config/navigation'
import { siteConfig } from '@/config/site'
import { allComponents } from './all-components'
import { PreviewCluster } from './preview-cluster'

export function HeroSection() {
  return (
    <section className="relative pt-16 text-center sm:pt-24">
      <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-[var(--color-brand-200)] bg-[color-mix(in_oklab,var(--color-surface-raised)_70%,transparent)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] backdrop-blur-md">
        <HardHat size={12} className="text-[var(--color-accent-orange)]" />
        {siteConfig.name}
        <span className="h-3 w-px bg-[var(--color-border)]" />
        {allComponents.length} components
      </p>

      <h1 className="mx-auto mt-6 max-w-4xl font-[family-name:var(--font-heading)] text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
        Build the site.
        <br />
        <span className="home-shine bg-gradient-to-r from-[var(--color-brand-600)] via-[var(--color-accent-orange)] to-[var(--color-brand-600)] bg-clip-text text-transparent">
          Keep it consistent.
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-xl text-base text-[var(--color-text-secondary)] sm:text-lg">
        {siteConfig.description} One place to check before you build the next screen.
      </p>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Button asChild size="lg">
          <Link to={docHref('overview', 'introduction')}>
            Get started <ArrowRight size={16} />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to="/docs/components">Browse components</Link>
        </Button>
      </div>

      <p className="mt-5 inline-flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
        Press
        <ShortcutKey />
        to search everything
      </p>

      <PreviewCluster />
    </section>
  )
}
