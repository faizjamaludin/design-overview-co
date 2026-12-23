import { FillCard, FillPanel } from '@/components/shared/FillLayout'
import { StatCard } from '@/components/shared/StatCard'

export default function FillLayoutDemo() {
  return (
    <div className="flex h-72 w-full flex-col overflow-y-auto">
      <FillPanel>
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Open" value={4} />
          <StatCard label="Closed" value={12} />
        </div>
        <FillCard>
          <p className="p-4 text-sm">This card takes the spare height.</p>
        </FillCard>
      </FillPanel>
    </div>
  )
}
