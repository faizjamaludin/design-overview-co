import { useState } from 'react'
import { CheckBox } from '@/components/access-levels/CheckBox'
import type { CheckState } from '@/components/access-levels/types'

const next: Record<CheckState, CheckState> = { unchecked: 'indeterminate', indeterminate: 'checked', checked: 'unchecked' }

export default function ThreeStateCheckBox() {
  const [state, setState] = useState<CheckState>('indeterminate')
  return (
    <div className="flex items-center gap-2 text-sm">
      <CheckBox state={state} onChange={() => setState(next[state])} />
      {state}
    </div>
  )
}
