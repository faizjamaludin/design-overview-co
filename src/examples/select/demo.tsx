import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const PRIORITY_LABELS = { low: 'Low', medium: 'Medium', high: 'High' } as const

export default function SelectDemo() {
  return (
    <div className="w-56">
      <Select>
        <SelectTrigger aria-label="Priority">
          <SelectValue placeholder="Select a priority…" />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
            <SelectItem key={value} value={value}>{label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
