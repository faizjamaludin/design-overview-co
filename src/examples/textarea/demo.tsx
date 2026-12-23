import FormField from '@/components/shared/FormField'
import { Textarea } from '@/components/ui/textarea'

export default function TextareaDemo() {
  return (
    <FormField label="Remarks" className="w-72">
      <Textarea placeholder="e.g. Revised after site visit" />
    </FormField>
  )
}
