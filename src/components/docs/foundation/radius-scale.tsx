import { radiusTokens } from './tokens'

export function RadiusScale() {
  return (
    <div className="my-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {radiusTokens.map((token) => (
        <div key={token.name} className="space-y-2">
          <div
            className="h-24 border-2 border-[var(--color-brand-400)] bg-[var(--color-brand-50)] dark:bg-[var(--color-brand-900)]"
            style={{ borderRadius: `var(${token.name})` }}
          />
          <p className="font-[family-name:var(--font-heading)] text-xs font-semibold text-[var(--color-text-primary)]">
            {token.name.replace('--', '')} · {token.value}
          </p>
          <p className="text-xs text-[var(--color-text-secondary)]">{token.usage}</p>
        </div>
      ))}
    </div>
  )
}
