import { useState } from 'react'
import DateOffsetChips from '@/components/shared/DateOffsetChips'
import { Input } from '@/components/ui/input'

export default function DateOffsetChipsDemo() {
  const [date, setDate] = useState('2026-12-01')
  return (
    <div className="w-72">
      <Input type="date" aria-label="Due date" value={date} onChange={(e) => setDate(e.target.value)} />
      <DateOffsetChips base={date} onPick={setDate} className="mt-2" />
    </div>
  )
}
