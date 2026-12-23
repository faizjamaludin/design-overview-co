import { NavLink } from 'react-router-dom'
import { navigation } from '@/config/navigation'
import { cn } from '@/lib/utils'
import { Logo } from './logo'
import { MobileNav } from './mobile-nav'
import { SearchCommand } from './search-command'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface-raised)]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 sm:px-6">
        <MobileNav />
        <Logo />
        <nav aria-label="Main" className="ml-6 hidden items-center gap-1 lg:flex">
          {navigation.map((section) => (
            <NavLink
              key={section.id}
              to={`/docs/${section.id}`}
              className={({ isActive }) =>
                cn(
                  'rounded-[var(--radius-sm)] px-3 py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'text-[var(--color-brand-600)] dark:text-[var(--color-brand-300)]'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
                )
              }
            >
              {section.title}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <SearchCommand />
        </div>
      </div>
    </header>
  )
}
