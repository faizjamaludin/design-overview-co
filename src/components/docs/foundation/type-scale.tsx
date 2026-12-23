import { cn } from '@/lib/utils'
import { typeScale } from './tokens'

export function TypeScale() {
  return (
    <div className="my-6 divide-y divide-[var(--color-border)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)]">
      {typeScale.map((step) => (
        <div key={step.usage} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:gap-6">
          <div className="w-44 shrink-0 space-y-0.5">
            <p className="text-xs font-medium tracking-wide text-[var(--color-text-primary)]">{step.label}</p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {step.px} · {step.font === 'heading' ? 'Poppins' : 'Inter'}
            </p>
          </div>
          <p
            className={cn(
              'min-w-0 truncate text-[var(--color-text-primary)]',
              step.className,
              step.weight,
              step.font === 'heading' ? 'font-[family-name:var(--font-heading)]' : 'font-[family-name:var(--font-body)]',
            )}
          >
            {step.usage}
          </p>
        </div>
      ))}
    </div>
  )
}
