import { RotateCcw, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AutoFillBadgeProps {
  /** Where the value came from, e.g. "JPS Profile" or "Prior Claim #02". */
  source: string
  /** True once the user has changed the field away from the auto-filled value. */
  overridden?: boolean
  /** Puts the auto-filled value back. Without it the reset button is not shown. */
  onReset?: () => void
  className?: string
}

export default function AutoFillBadge({ source, overridden = false, onReset, className }: AutoFillBadgeProps) {
  return (
    <span className={cn('inline-flex flex-wrap items-center gap-1.5 text-[10px] font-[var(--font-body)]', className)}>
      <span
        className={cn(
          'inline-flex items-center gap-1 rounded-[var(--radius-xs)] px-1.5 py-0.5 font-medium',
          overridden
            ? 'bg-[var(--color-warning-bg)] text-[var(--color-warning)]'
            : 'bg-[var(--color-brand-50)] text-[var(--color-brand-700)]',
        )}
      >
        <Sparkles size={10} />
        {overridden ? `Edited (was from ${source})` : `Auto-filled from ${source}`}
      </span>
      {onReset && overridden && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-[var(--radius-xs)] px-1.5 py-0.5 font-medium text-[var(--color-brand-600)] transition-colors hover:bg-[var(--color-brand-50)] pointer-coarse:min-h-10"
        >
          <RotateCcw size={10} />
          Reset
        </button>
      )}
    </span>
  )
}
