import QuickChips from './QuickChips'
import { DATE_OFFSETS, shiftDate, toIsoDate } from './quickChipPresets'

interface DateOffsetChipsProps {
  /** Date the offsets count from (YYYY-MM-DD). Today when empty or not a valid date. */
  base?: string
  onPick: (isoDate: string) => void
  disabled?: boolean
  className?: string
  /** The offsets to offer; all of them when left out. */
  offsets?: readonly string[]
}

export default function DateOffsetChips({ base, onPick, disabled, className, offsets = DATE_OFFSETS }: DateOffsetChipsProps) {
  const from = base && /^\d{4}-\d{2}-\d{2}$/.test(base) ? base : toIsoDate(new Date())
  return (
    <QuickChips
      chips={offsets.map((o) => ({ value: o, label: o }))}
      disabled={disabled}
      className={className}
      onPick={(offset) => {
        const next = shiftDate(from, offset)
        if (next) onPick(next)
      }}
    />
  )
}
