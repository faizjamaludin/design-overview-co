import FormField from '@/components/shared/FormField'
import { InfoTip } from '@/components/shared/InfoTip'
import { Input } from '@/components/ui/input'

export default function InfoTipDemo() {
  return (
    <FormField label="Project Code" hint={<InfoTip text="Leave empty and a code is auto-generated on save." />} className="w-72">
      <Input placeholder="e.g. PRJ-2026-0001" />
    </FormField>
  )
}
