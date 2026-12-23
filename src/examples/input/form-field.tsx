import { Input } from '@/components/ui/input'
import FormField from '@/components/shared/FormField'

export default function InputFormField() {
  return (
    <div className="flex w-72 flex-col gap-4">
      <FormField label="Client Name" required>
        <Input placeholder="e.g. Sample Builders Sdn Bhd" />
      </FormField>
      <FormField label="Contract Value (RM)" error="Enter an amount above 0.">
        <Input inputMode="decimal" defaultValue="0" />
      </FormField>
    </div>
  )
}
