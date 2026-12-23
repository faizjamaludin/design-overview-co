import { Input } from '@/components/ui/input'

export default function InputDemo() {
  return (
    <div className="flex w-72 flex-col gap-3">
      <Input aria-label="Project name" placeholder="Project name" />
      <Input aria-label="Project code" defaultValue="PRJ-2026-0001" disabled />
    </div>
  )
}
