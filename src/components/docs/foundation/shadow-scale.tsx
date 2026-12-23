import { shadowTokens } from './tokens'

export function ShadowScale() {
  return (
    <div className="my-6 grid gap-6 rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-6 sm:grid-cols-2">
      {shadowTokens.map((token) => (
        <div key={token.name} className="space-y-3">
          <div
            className="h-28 rounded-[var(--radius-md)] bg-[var(--color-surface-raised)]"
            style={{ boxShadow: `var(${token.name})` }}
          />
          <p className="font-[family-name:var(--font-heading)] text-xs font-semibold text-[var(--color-text-primary)]">{token.name.replace('--', '')}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">{token.usage}</p>
        </div>
      ))}
    </div>
  )
}
