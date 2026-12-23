import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-[13px] font-medium transition-[background-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-600)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 font-[var(--font-heading)] cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[var(--color-brand-600)] border border-[var(--color-brand-600)] text-white hover:bg-[var(--color-brand-700)]',
        destructive:
          'text-[var(--color-error)] border border-[var(--color-status-red-border)] hover:bg-[var(--color-error-bg)] bg-transparent',
        outline:
          'border border-[var(--color-border)] bg-[var(--color-surface-raised)] hover:bg-[var(--color-surface-overlay)] text-[var(--color-text-primary)]',
        secondary:
          'bg-[var(--color-surface-overlay)] text-[var(--color-text-primary)] hover:bg-[var(--color-border)]',
        ghost:
          'hover:bg-[var(--color-nav-on)] text-[var(--color-text-primary)] bg-transparent',
        link: 'text-[var(--color-brand-600)] underline-offset-4 hover:underline bg-transparent',
      },
      size: {
        default: 'h-9 px-4 rounded-[var(--radius-sm)] pointer-coarse:min-h-10 pointer-coarse:min-w-10',
        sm: 'h-8 px-3 text-xs rounded-[var(--radius-sm)] pointer-coarse:min-h-10 pointer-coarse:min-w-10',
        lg: 'h-10 px-6 rounded-[var(--radius-sm)]',
        icon: 'h-9 w-9 rounded-[var(--radius-sm)] pointer-coarse:min-h-10 pointer-coarse:min-w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
