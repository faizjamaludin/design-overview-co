import { CheckCircle, Clock, DollarSign, Download, FileText, MessageSquare } from 'lucide-react'
import { InfoRow } from '@/components/shared/InfoRow'
import { Button } from '@/components/ui/button'
import { cn, formatCurrency } from '@/lib/utils'
import { Card, PageHeader } from './parts'

const stats = [
  { label: 'Work Done This Claim', value: 120000, icon: FileText, color: 'bg-[var(--color-brand-50)] text-[var(--color-brand-500)]' },
  { label: 'Retention', value: 6000, icon: DollarSign, color: 'bg-[var(--color-error-bg)] text-[var(--color-error)]' },
  { label: 'Net Claimed', value: 114000, icon: CheckCircle, color: 'bg-[var(--color-info-bg)] text-[var(--color-info)]' },
  { label: 'Certified', value: null, icon: CheckCircle, color: 'bg-[var(--color-success-bg)] text-[var(--color-success)]' },
]

export default function DetailLayout() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="CLM-001"
        subtitle="Claims › Sample Tower A"
        icon={FileText}
        back="/projects"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full border border-[var(--color-status-yellow-border)] bg-[var(--color-warning-bg)] text-[var(--color-warning)]">Submitted</span>
            <Button size="sm" variant="outline"><Download size={13} /> PDF</Button>
            <Button size="sm" variant="outline"><MessageSquare size={13} /> Notes</Button>
            <Button size="sm" className="bg-[var(--color-success)] hover:bg-green-700 text-white"><CheckCircle size={13} /> Certify</Button>
          </div>
        }
      />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-[var(--radius-md)] p-4 flex items-center gap-3">
              <div className={cn('w-9 h-9 rounded-[var(--radius-sm)] flex items-center justify-center shrink-0', s.color)}>
                <s.icon size={16} />
              </div>
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">{s.label}</p>
                <p className="text-sm font-bold font-[var(--font-heading)]">{s.value === null ? '—' : formatCurrency(s.value)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Same grid classes as the Claim page */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
          <Card title="Claim Information" icon={FileText} className="col-span-3">
            <div className="p-4">
              <InfoRow label="Project" value="Sample Tower A" />
              <InfoRow label="Client" value="Sample Holdings" />
              <InfoRow label="Type" value="Progress" />
              <InfoRow label="Claim Date" value="01 Dec 2026" />
              <InfoRow label="Claim Period" value="01 Nov 2026 – 30 Nov 2026" />
            </div>
          </Card>
          <Card title="History" icon={Clock} className="col-span-2">
            <div className="p-4 space-y-3">
              {[['Created', 'Kumar Selvam · 28 Nov 2026'], ['Submitted', 'Aina Rahman · 01 Dec 2026']].map(([label, by]) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-[var(--color-success-bg)]">
                    <CheckCircle size={12} className="text-[var(--color-success)]" />
                  </div>
                  <div>
                    <p className="text-xs font-medium">{label}</p>
                    <p className="text-[10px] text-[var(--color-text-muted)]">{by}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
