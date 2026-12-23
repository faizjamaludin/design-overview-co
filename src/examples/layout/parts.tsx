import type { ReactNode } from 'react'
import { ArrowLeft, type LucideIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// The page header and card markup that each ConstructOS page repeats inline.

export function PageHeader({ title, subtitle, icon: Icon, back, actions }: { title: string; subtitle: string; icon?: LucideIcon; back?: string; actions?: ReactNode }) {
  const navigate = useNavigate()
  return (
    <div className="bg-[var(--color-surface-raised)] border-b border-[var(--color-border)] px-4 sm:px-6 py-4 flex flex-wrap items-start justify-between gap-3 sm:gap-4 shrink-0">
      <div className="flex items-center gap-3">
        {back && (
          <Button variant="ghost" size="sm" onClick={() => navigate(back)} className="h-8 w-8 p-0" aria-label="Back">
            <ArrowLeft size={15} />
          </Button>
        )}
        <div>
          <div className="flex items-center gap-2">
            {Icon && <Icon size={16} className="text-[var(--color-brand-500)]" />}
            <h2 className="text-base font-bold font-[var(--font-heading)]">{title}</h2>
          </div>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{subtitle}</p>
        </div>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}

export function Card({ title, subtitle, icon: Icon, action, className, children }: { title: string; subtitle?: string; icon: LucideIcon; action?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div className={cn('bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-[var(--radius-md)] overflow-hidden', className)}>
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--color-border)]">
        <div className="w-7 h-7 rounded-[var(--radius-sm)] bg-[var(--color-brand-50)] flex items-center justify-center">
          <Icon size={14} className="text-[var(--color-brand-500)]" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold font-[var(--font-heading)]">{title}</p>
          {subtitle && <p className="text-xs text-[var(--color-text-muted)]">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  )
}
