import { useState } from 'react'
import { BarChart2, Plus, Search, Users } from 'lucide-react'
import { STAGES, stageLabelMap, type Lead } from '@/components/crm/data'
import KanbanColumn from '@/components/crm/KanbanColumn'
import { StatCard } from '@/components/shared/StatCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatCurrency } from '@/lib/utils'
import { PageHeader } from './parts'

const lead = (id: string, company: string, stage: Lead['stage'], value: number): Lead => ({
  id, company, stage, value, contactName: 'Sample Contact', contactEmail: 'contact@example.com', phone: '012-000 0000',
  source: 'Referral', assignedTo: 'Aina Rahman', lastActivity: '2026-12-01', notes: '',
})

const initial = [
  lead('l1', 'Sample Holdings', 'NEW', 850000),
  lead('l2', 'Demo Logistics', 'CONTACTED', 2400000),
  lead('l3', 'Example Development', 'QUALIFIED', 5600000),
  lead('l4', 'Contoh Builders', 'TENDER', 3100000),
  lead('l5', 'Trial Ventures', 'NEW', 420000),
]

export default function KanbanLayout() {
  const [leads, setLeads] = useState(initial)
  const [search, setSearch] = useState('')
  const shown = leads.filter((l) => l.company.toLowerCase().includes(search.toLowerCase()))

  // The app asks for the stage in a dialog; the preview moves the lead one stage on
  const move = (target: Lead) =>
    setLeads((all) => all.map((l) => (l.id === target.id ? { ...l, stage: STAGES[Math.min(STAGES.indexOf(l.stage) + 1, STAGES.length - 1)] } : l)))

  return (
    <div className="flex flex-col h-full">
      <PageHeader title="CRM" subtitle="Operations › CRM" actions={<Button size="sm"><Plus size={14} /> Add Lead</Button>} />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Total Leads" value={leads.length} />
          <StatCard label="Pipeline Value (RM)" value={formatCurrency(leads.reduce((s, l) => s + l.value, 0))} />
          <StatCard label="Win Rate" value="0.0%" />
          <StatCard label="Stages" value={Object.keys(stageLabelMap).length} />
        </div>
        <div className="bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-[var(--radius-md)] overflow-hidden">
          <Tabs defaultValue="kanban">
            <div className="px-4 pt-3 border-b border-[var(--color-border)]">
              <TabsList className="bg-transparent p-0 gap-0 rounded-none h-auto">
                <TabsTrigger value="kanban"><BarChart2 size={13} /> Kanban View</TabsTrigger>
                <TabsTrigger value="list"><Users size={13} /> List View</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="kanban" className="m-0">
              <div className="p-4">
                <div className="relative mb-4 sm:max-w-sm">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
                  <Input aria-label="Search leads" placeholder="Search company..." className="pl-8 h-8 text-xs" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                {/* The board scrolls sideways; columns keep their width */}
                <div className="overflow-x-auto pb-2">
                  <div className="flex gap-3" style={{ minWidth: 'max-content' }}>
                    {STAGES.map((stage) => (
                      <KanbanColumn key={stage} stage={stage} leads={shown.filter((l) => l.stage === stage)} onMove={move} onCardClick={() => {}} />
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="list" className="m-0">
              <p className="p-4 text-sm text-[var(--color-text-muted)]">The list view follows the List layout.</p>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
