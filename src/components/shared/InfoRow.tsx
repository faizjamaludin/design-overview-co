import { cn } from '@/lib/utils'

export function InfoRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-[var(--color-border-subtle)] last:border-0">
      <span className="text-xs text-[var(--color-text-muted)] w-36 shrink-0 pt-0.5">{label}</span>
      <span className={cn('text-xs text-[var(--color-text-primary)] font-medium flex-1', mono && 'tracking-wide')}>{value || '—'}</span>
    </div>
  )
}
