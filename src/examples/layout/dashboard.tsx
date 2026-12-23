import { ArrowRight, Bell, FileText, FolderOpen, Plus, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { StatCard } from '@/components/shared/StatCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatCurrency } from '@/lib/utils'
import { Card, PageHeader } from './parts'
import { projects } from './sample-data'

export default function DashboardLayout() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Good morning, Aina"
        subtitle="2 active sites · 1 alert need attention"
        actions={
          <Button size="sm" asChild>
            <Link to="/projects/new"><Plus size={13} /> New Project</Link>
          </Button>
        }
      />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
          <StatCard label="Active Projects" value={2} />
          <StatCard label="Total Revenue YTD" value={formatCurrency(4200000)} trend={{ value: 8 }} />
          <StatCard label="Active Employees" value={48} />
          <StatCard label="Open Safety Issues" value={1} />
        </div>

        {/* Two thirds of records, one third of side cards, from xl up */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className="xl:col-span-2 space-y-5">
            <Card title="Recent Projects" icon={FolderOpen}>
              <div className="divide-y divide-[var(--color-border-subtle)]">
                {projects.map((p) => (
                  <div key={p.id} className="px-4 py-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium">{p.name}</p>
                      <Badge variant={p.variant} className="text-[10px]">{p.status}</Badge>
                    </div>
                    <Progress value={p.progress} className="h-1.5" aria-label={`${p.name} progress`} />
                  </div>
                ))}
              </div>
            </Card>
            <Card
              title="Recent Claims"
              subtitle="Billing submissions"
              icon={FileText}
              action={<Button variant="ghost" size="sm" className="text-xs gap-1" asChild><Link to="/claims/CLM-001">View all <ArrowRight size={12} /></Link></Button>}
            >
              <Table>
                <TableHeader>
                  <TableRow><TableHead>Claim ID</TableHead><TableHead>Project</TableHead><TableHead className="text-right">Amount</TableHead><TableHead>Status</TableHead></TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium text-[var(--color-brand-600)] tracking-wide">CLM-001</TableCell>
                    <TableCell>Sample Tower A</TableCell>
                    <TableCell className="text-right font-medium">{formatCurrency(120000)}</TableCell>
                    <TableCell><Badge variant="warning" className="text-[10px]">Submitted</Badge></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
          </div>
          <div className="space-y-5">
            <Card title="Alerts" icon={Bell}>
              <p className="p-4 text-xs text-[var(--color-text-secondary)]">1 vehicle: road tax expiring within 60 days.</p>
            </Card>
            <Card title="Quick Actions" icon={Zap}>
              <div className="p-4 grid grid-cols-2 gap-2">
                {['New Project', 'New Claim', 'Add Lead', 'New Invoice'].map((a) => (
                  <Button key={a} variant="outline" size="sm">{a}</Button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
