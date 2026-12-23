import { StatCard } from '@/components/shared/StatCard'

export default function StatCardDemo() {
  return (
    <div className="grid w-full grid-cols-2 gap-3 lg:grid-cols-3">
      <StatCard label="Active Projects" value={12} />
      <StatCard label="Claims This Month" value="RM 1.24M" trend={{ value: 8, label: 'vs last month' }} />
      <StatCard label="Overdue Invoices" value={3} trend={{ value: -2 }} />
    </div>
  )
}
