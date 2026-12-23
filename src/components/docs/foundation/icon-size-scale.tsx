import { Bell } from 'lucide-react'
import { iconSizes } from './tokens'

export function IconSizeScale() {
  return (
    <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {iconSizes.map(({ size, usage }) => (
        <div key={size} className="flex flex-col items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-4 text-center">
          <div className="flex h-10 items-center">
            <Bell size={size} className="text-[var(--color-brand-600)] dark:text-[var(--color-brand-300)]" />
          </div>
          <p className="font-[family-name:var(--font-heading)] text-xs font-semibold text-[var(--color-text-primary)]">{size}px</p>
          <p className="text-[length:var(--font-size-tiny)] leading-snug text-[var(--color-text-muted)]">{usage.split(' — ')[0]}</p>
        </div>
      ))}
    </div>
  )
}
