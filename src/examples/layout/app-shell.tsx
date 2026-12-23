import { FolderOpen, Plus } from 'lucide-react'
import { EmptyState } from '@/components/shared/EmptyState'
import { StatCard } from '@/components/shared/StatCard'
import { Button } from '@/components/ui/button'
import { Card, PageHeader } from './parts'

/** The page pattern inside the shell: sticky header, then a scrolling body. */
export default function AppShellLayout() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Page Title"
        subtitle="Group › Page Title"
        actions={<Button size="sm"><Plus size={14} /> Primary Action</Button>}
      />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {['First figure', 'Second figure', 'Third figure', 'Fourth figure'].map((label) => (
            <StatCard key={label} label={label} value="—" />
          ))}
        </div>
        <Card title="Main Content" subtitle="The page’s main card" icon={FolderOpen}>
          <EmptyState icon={FolderOpen} title="Nothing here yet" description="The page content goes in this card." />
        </Card>
      </div>
    </div>
  )
}
