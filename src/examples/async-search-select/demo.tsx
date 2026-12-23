import { useState } from 'react'
import AsyncSearchSelect, { type AsyncSearchOption } from '@/components/shared/AsyncSearchSelect'

const materials: AsyncSearchOption[] = [
  { id: 'm1', label: 'Cement', sublabel: 'bag' },
  { id: 'm2', label: 'Sand', sublabel: 'm³' },
  { id: 'm3', label: 'Steel bar T12', sublabel: 'ton' },
]

const search = async (q: string) => materials.filter((m) => m.label.toLowerCase().includes(q.toLowerCase()))

export default function AsyncSearchSelectDemo() {
  const [selected, setSelected] = useState<AsyncSearchOption | null>(null)
  return (
    <div className="w-64">
      <AsyncSearchSelect value={selected?.id ?? ''} displayValue={selected?.label ?? ''} onSelect={setSelected} search={search} placeholder="Search materials…" />
    </div>
  )
}
