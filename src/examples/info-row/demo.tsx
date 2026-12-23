import { InfoRow } from '@/components/shared/InfoRow'

export default function InfoRowDemo() {
  return (
    <div className="w-full max-w-md">
      <InfoRow label="Project Code" value="PRJ-2026-0001" mono />
      <InfoRow label="Client" value="Sample Holdings" />
      <InfoRow label="Completion Date" value="" />
    </div>
  )
}
