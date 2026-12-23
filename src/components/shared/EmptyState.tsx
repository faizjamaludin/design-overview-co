import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: { label: string; onClick: () => void }
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-14 gap-3">
      <div className="w-11 h-11 rounded-[var(--radius-md)] bg-[var(--color-brand-50)] flex items-center justify-center">
        <Icon size={22} className="text-[var(--color-brand-400)]" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-[var(--color-text-primary)] font-[var(--font-heading)]">{title}</p>
        <p className="text-xs text-[var(--color-text-muted)] mt-0.5 max-w-xs">{description}</p>
      </div>
      {action && (
        <Button
          size="sm"
          className="bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white mt-1"
          onClick={action.onClick}
        >
          <Plus size={14} />
          {action.label}
        </Button>
      )}
    </div>
  )
}
