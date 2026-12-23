import type { ComponentProps, ReactNode } from 'react'
import { TabsContent } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

// Layout primitives that make a tab's content fill the height left on the page,
// so cards stretch to the bottom of the screen instead of ending where their
// content ends. They grow to fill but never shrink below their content (min-h-max),
// so tall content scrolls the page instead of being clipped. The page body must be a flex column and the <Tabs> root must be
// `flex flex-col flex-1` (see ProjectsPage).

/** A <TabsContent> that stretches to fill the remaining page height. */
export function FillTabContent({ className, ...props }: ComponentProps<typeof TabsContent>) {
  return <TabsContent className={cn('m-0 flex flex-col flex-1', className)} {...props} />
}

/** Root of a tab: stacks its children vertically with a gap and fills the height. */
export function FillPanel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex flex-col flex-1 gap-4 min-h-max', className)}>{children}</div>
}

/** The standard card; the one that should grow to take the spare height. */
export function FillCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn(
      'bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-[var(--radius-md)] overflow-hidden flex flex-col flex-1 min-h-max',
      className,
    )}>
      {children}
    </div>
  )
}
