import { cn } from '@/lib/utils'
import type { QuickChip } from './quickChipPresets'

interface QuickChipsProps {
  chips: QuickChip[]
  onPick: (value: string) => void
  /** Chip to show as chosen, when the field's value is one of them. */
  selected?: string
  disabled?: boolean
  className?: string
}

export default function QuickChips({ chips, onPick, selected, disabled, className }: QuickChipsProps) {
  return (
    <div className={cn('flex flex-wrap gap-1.5', className)}>
      {chips.map((chip) => {
        const active = chip.value === selected
        return (
          <button
            key={chip.value}
            type="button"
            disabled={disabled}
            aria-pressed={selected === undefined ? undefined : active}
            onClick={() => onPick(chip.value)}
            className={cn(
              'inline-flex h-6 pointer-coarse:h-10 pointer-coarse:min-w-10 items-center justify-center rounded-full border px-2.5 text-[11px] font-medium font-[var(--font-body)] transition-colors disabled:cursor-not-allowed disabled:opacity-50',
              active
                ? 'border-[var(--color-brand-600)] bg-[var(--color-brand-600)] text-white'
                : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-brand-200)] hover:bg-[var(--color-brand-50)] hover:text-[var(--color-brand-700)]',
            )}
          >
            {chip.label}
          </button>
        )
      })}
    </div>
  )
}
