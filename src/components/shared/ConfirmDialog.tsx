import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog'

interface ConfirmDialogProps {
  open: boolean
  onOpenChange?: (open: boolean) => void
  title: string
  description: string
  confirmLabel?: string
  destructive?: boolean
  variant?: 'default' | 'destructive' | string
  onConfirm: () => void
  onCancel?: () => void
  loading?: boolean
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Confirm',
  destructive = false,
  variant,
  onConfirm,
  onCancel,
  loading = false,
}: ConfirmDialogProps) {
  const isDestructive = destructive || variant === 'destructive'
  const close = () => {
    onCancel?.()
    onOpenChange?.(false)
  }
  return (
    <Dialog open={open} onOpenChange={(next) => (next ? onOpenChange?.(next) : close())}>
      <DialogContent className="bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-modal)] max-w-sm p-0">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--color-border)]">
          <div className={`w-7 h-7 rounded-[var(--radius-sm)] flex items-center justify-center ${isDestructive ? 'bg-[var(--color-error-bg)]' : 'bg-[var(--color-warning-bg)]'}`}>
            <AlertTriangle size={14} className={isDestructive ? 'text-[var(--color-error)]' : 'text-[var(--color-warning)]'} />
          </div>
          <DialogTitle className="text-sm font-semibold font-[var(--font-heading)]">{title}</DialogTitle>
        </div>
        <div className="p-4">
          <p className="text-sm text-[var(--color-text-secondary)]">{description}</p>
        </div>
        <div className="flex justify-end gap-2 px-4 py-3 border-t border-[var(--color-border)]">
          <Button size="sm" variant="outline" onClick={close} disabled={loading}>
            Cancel
          </Button>
          <Button
            size="sm"
            disabled={loading}
            onClick={onConfirm}
            className={
              isDestructive
                ? 'bg-[var(--color-error)] hover:bg-red-700 text-white'
                : 'bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white'
            }
          >
            {confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
