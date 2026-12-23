import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-[var(--radius-xs)] border px-2.5 py-0.5 text-xs font-medium transition-colors font-[var(--font-body)]',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-[var(--color-brand-50)] text-[var(--color-brand-600)]',
        secondary:
          'border-transparent bg-[var(--color-neutral-bg)] text-[var(--color-text-muted)]',
        success:
          'border-transparent bg-[var(--color-success-bg)] text-[var(--color-success)]',
        warning:
          'border-transparent bg-[var(--color-warning-bg)] text-[var(--color-warning)]',
        destructive:
          'border-transparent bg-[var(--color-error-bg)] text-[var(--color-error)]',
        info:
          'border-transparent bg-[var(--color-info-bg)] text-[var(--color-info)]',
        outline:
          'border-[var(--color-border)] text-[var(--color-text-secondary)] bg-transparent',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
