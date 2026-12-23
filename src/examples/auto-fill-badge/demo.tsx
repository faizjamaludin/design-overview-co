import { useState } from 'react'
import AutoFillBadge from '@/components/shared/AutoFillBadge'
import { Input } from '@/components/ui/input'

export default function AutoFillBadgeDemo() {
  const [value, setValue] = useState('5')
  return (
    <div className="flex w-72 flex-col gap-1.5">
      <Input aria-label="Retention %" value={value} onChange={(e) => setValue(e.target.value)} />
      <AutoFillBadge source="project terms" overridden={value !== '5'} onReset={() => setValue('5')} />
    </div>
  )
}
