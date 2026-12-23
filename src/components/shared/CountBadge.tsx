import { cn } from '@/lib/utils'

// Small pill showing a count next to a tab or toggle label. `active` is for use
// on a filled (selected) button, where the badge needs a translucent white look.
export function CountBadge({ count, active = false }: { count: number; active?: boolean }) {
  return (
    <span className={cn(
      'ml-1.5 inline-flex items-center justify-center min-w-[18px] text-[10px] font-semibold px-1.5 py-0.5 rounded-full',
      active ? 'bg-white/25 text-white' : 'bg-[var(--color-brand-100)] text-[var(--color-brand-600)]',
    )}>
      {count}
    </span>
  )
}
