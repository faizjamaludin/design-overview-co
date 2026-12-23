import { Check, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CheckState } from './types'

interface CheckBoxProps {
  state: CheckState
  onChange?: (e: React.MouseEvent<HTMLButtonElement>) => void
}

export function CheckBox({ state, onChange }: CheckBoxProps) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={cn(
        'h-4 w-4 shrink-0 rounded-[4px] border flex items-center justify-center transition-colors',
        state === 'unchecked' && 'border-[var(--color-border)] bg-white',
        (state === 'checked' || state === 'indeterminate') &&
          'bg-[var(--color-brand-600)] border-[var(--color-brand-600)]',
      )}
    >
      {state === 'checked' && <Check size={10} strokeWidth={3} className="text-white" />}
      {state === 'indeterminate' && <Minus size={10} strokeWidth={3} className="text-white" />}
    </button>
  )
}
