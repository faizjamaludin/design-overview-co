import { useState } from 'react'
import QuickChips from '@/components/shared/QuickChips'
import { UNIT_CHIPS } from '@/components/shared/quickChipPresets'

export default function QuickChipsDemo() {
  const [unit, setUnit] = useState('m²')
  return <QuickChips chips={UNIT_CHIPS} selected={unit} onPick={setUnit} />
}
