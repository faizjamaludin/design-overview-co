import { Users, ArrowRight, Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatDate } from '@/lib/utils'
import { sourceVariantMap, type Lead } from '@/components/crm/data'

interface KanbanCardProps {
  lead: Lead
  onMove: (lead: Lead) => void
  onClick: (lead: Lead) => void
}

export default function KanbanCard({ lead, onMove, onClick }: KanbanCardProps) {
  return (
    <div
      onClick={() => onClick(lead)}
      className="bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-[var(--radius-md)] p-3 space-y-2.5 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold font-[var(--font-heading)] text-[var(--color-text-primary)] leading-snug">
          {lead.company}
        </p>
        {lead.source && (
          <Badge variant={sourceVariantMap[lead.source] ?? 'secondary'} className="text-[10px] shrink-0 px-1.5 py-0">
            {lead.source}
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-full bg-[var(--color-brand-100)] flex items-center justify-center shrink-0">
          <Users size={10} className="text-[var(--color-brand-600)]" />
        </div>
        <p className="text-[11px] text-[var(--color-text-secondary)] truncate">{lead.contactName}</p>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold font-[var(--font-heading)] text-[var(--color-brand-700)]">
          {formatCurrency(lead.value)}
        </span>
        {lead.convertedProjectId && (
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[var(--color-success-bg)] text-[var(--color-success)] tracking-wide">
            ✓ WON
          </span>
        )}
      </div>

      {lead.tenderDeadline && (
        <div className="flex items-center gap-1 text-[10px] text-[var(--color-warning)]">
          <Calendar size={9} />
          <span>Due {formatDate(lead.tenderDeadline)}</span>
        </div>
      )}

      {!lead.tenderDeadline && (
        <div className="flex items-center gap-1 text-[10px] text-[var(--color-text-muted)]">
          <Calendar size={9} />
          <span>{formatDate(lead.lastActivity)}</span>
        </div>
      )}

      <button
        onClick={(e) => { e.stopPropagation(); onMove(lead) }}
        className="w-full flex items-center justify-center gap-1 text-[10px] font-medium text-[var(--color-brand-600)] py-1 rounded-[var(--radius-sm)] border border-[var(--color-brand-200)] bg-[var(--color-brand-50)] hover:bg-[var(--color-brand-100)] transition-colors"
      >
        Move Stage <ArrowRight size={9} />
      </button>
    </div>
  )
}
