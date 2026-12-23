import { Building2 } from 'lucide-react'
import { cn, formatCurrency } from '@/lib/utils'
import {
  stageBorderColors,
  stageHeaderColors,
  stageColors,
  stageLabelMap,
  type Lead,
  type LeadStage,
} from '@/components/crm/data'
import KanbanCard from '@/components/crm/KanbanCard'

interface KanbanColumnProps {
  stage: LeadStage
  leads: Lead[]
  onMove: (lead: Lead) => void
  onCardClick: (lead: Lead) => void
}

export default function KanbanColumn({ stage, leads: columnLeads, onMove, onCardClick }: KanbanColumnProps) {
  const totalValue = columnLeads.reduce((sum, l) => sum + l.value, 0)

  return (
    <div
      className={cn(
        'flex flex-col rounded-[var(--radius-md)] border overflow-hidden',
        'min-w-[230px] max-w-[230px]',
        stageBorderColors[stage],
      )}
    >
      <div
        className={cn(
          'flex items-center justify-between gap-2 px-3 py-2.5 border-b',
          stageHeaderColors[stage],
          stageBorderColors[stage],
        )}
      >
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold font-[var(--font-heading)]">{stageLabelMap[stage]}</span>
          <span className={cn('text-[10px] font-semibold px-1.5 py-0.5 rounded-full', stageColors[stage])}>
            {columnLeads.length}
          </span>
        </div>
        <span className="text-[10px] font-medium text-[var(--color-text-muted)] whitespace-nowrap">
          {formatCurrency(totalValue)}
        </span>
      </div>

      <div
        className="flex-1 overflow-y-auto p-2 space-y-2 bg-[var(--color-surface)]"
        style={{ minHeight: '120px', maxHeight: '520px' }}
      >
        {columnLeads.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 gap-1">
            <Building2 size={16} className="text-[var(--color-text-muted)]" />
            <p className="text-[10px] text-[var(--color-text-muted)] text-center">No leads</p>
          </div>
        ) : (
          columnLeads.map((lead) => (
            <KanbanCard key={lead.id} lead={lead} onMove={onMove} onClick={onCardClick} />
          ))
        )}
      </div>
    </div>
  )
}
