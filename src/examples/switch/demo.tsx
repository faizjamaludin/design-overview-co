import { useId } from 'react'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'

export default function SwitchDemo() {
  const id = useId()
  return (
    <div className="flex items-center gap-2">
      <Switch id={id} defaultChecked />
      <Label htmlFor={id}>Active</Label>
    </div>
  )
}
