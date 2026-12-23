import { useId } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

export default function CheckboxDemo() {
  const id = useId()
  return (
    <div className="flex flex-col gap-3">
      {['Include retention', 'Include variations'].map((label, i) => (
        <div key={label} className="flex items-center gap-2">
          <Checkbox id={`${id}-${i}`} defaultChecked={i === 0} />
          <Label htmlFor={`${id}-${i}`}>{label}</Label>
        </div>
      ))}
    </div>
  )
}
