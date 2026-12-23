import { useState } from 'react'
import SearchableSelect from '@/components/shared/SearchableSelect'

const options = [
  { value: 'aina', label: 'Aina Rahman', sublabel: 'Project Manager' },
  { value: 'kumar', label: 'Kumar Selvam', sublabel: 'Quantity Surveyor' },
  { value: 'wei', label: 'Tan Wei Ming', sublabel: 'Site Supervisor' },
]

export default function SearchableSelectDemo() {
  const [value, setValue] = useState('')
  return (
    <div className="w-64">
      <SearchableSelect value={value} onValueChange={setValue} options={options} placeholder="Select a member…" />
    </div>
  )
}
