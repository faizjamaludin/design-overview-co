import { useState } from 'react'
import SmartSelect from '@/components/shared/SmartSelect'
import type { SmartOption } from '@/components/shared/smartSelectHelpers'

export default function SmartSelectDemo() {
  const [options, setOptions] = useState<SmartOption[]>([
    { value: 'labour', label: 'Labour', group: 'Costs' },
    { value: 'material', label: 'Material', group: 'Costs' },
    { value: 'permit', label: 'Permit', group: 'Fees' },
  ])
  const [value, setValue] = useState('labour')
  return (
    <div className="w-64">
      <SmartSelect
        value={value}
        onValueChange={setValue}
        options={options}
        clearable
        autoFill={{ source: 'last claim', defaultValue: 'labour' }}
        onCreate={async (name) => {
          const option = { value: name.toLowerCase(), label: name }
          setOptions((prev) => [...prev, option])
          return option
        }}
      />
    </div>
  )
}
