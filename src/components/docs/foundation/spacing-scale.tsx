import { spacingTokens } from './tokens'

export function SpacingScale() {
  return (
    <div className="my-6 divide-y divide-[var(--color-border-subtle)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)]">
      {spacingTokens.map((token) => (
        <div key={token.step} className="flex items-center gap-4 px-4 py-3">
          <p className="w-24 shrink-0 font-[family-name:var(--font-heading)] text-xs font-semibold text-[var(--color-text-primary)]">
            {token.step} · {token.value}px
          </p>
          <div className="hidden w-48 shrink-0 sm:block">
            <div className="h-3 rounded-[var(--radius-sm)] bg-[var(--color-brand-400)]" style={{ width: token.value * 2 }} />
          </div>
          <p className="min-w-0 text-xs text-[var(--color-text-secondary)]">{token.usage}</p>
        </div>
      ))}
    </div>
  )
}
