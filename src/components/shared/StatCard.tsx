import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string | number
  // Accepted so existing call sites keep compiling; the console style shows no icon tile.
  icon?: LucideIcon
  iconColor?: string
  trend?: { value: number; label?: string }
  className?: string
}

export function StatCard({ label, value, trend, className }: StatCardProps) {
  return (
    <div
      className={cn(
        'bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-[var(--radius-md)] p-3 sm:p-4 min-w-0',
        className,
      )}
    >
      <p className="text-xs text-[var(--color-text-muted)] font-[var(--font-body)] truncate">{label}</p>
      <p className="text-[15px] sm:text-xl font-semibold text-[var(--color-text-primary)] font-[var(--font-heading)] leading-tight mt-1 [overflow-wrap:anywhere]">
        {value}
      </p>
      {trend && (
        <p
          className={cn(
            'text-xs flex items-center gap-0.5 mt-1 font-medium',
            trend.value >= 0 ? 'text-[var(--color-success)]' : 'text-[var(--color-error)]',
          )}
        >
          {trend.value >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {Math.abs(trend.value)}%
          {trend.label && <span className="text-[var(--color-text-muted)] font-normal ml-1">{trend.label}</span>}
        </p>
      )}
    </div>
  )
}
