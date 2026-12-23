import { Field } from '@/components/shared/Field'
import { Input } from '@/components/ui/input'

export default function FieldDemo() {
  return (
    <div className="w-72">
      <Field label="Contract Number" required>
        <Input placeholder="e.g. JKR/2026/001" />
      </Field>
    </div>
  )
}
