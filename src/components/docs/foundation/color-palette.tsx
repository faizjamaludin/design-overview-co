import { useState } from 'react'
import { Check } from 'lucide-react'
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard'
import { useCssVariables } from '@/hooks/use-css-variables'
import { cn } from '@/lib/utils'
import { colorGroups, type ColorGroupId } from './tokens'

interface ColorPaletteProps {
  group: ColorGroupId
}

export function ColorPalette({ group }: ColorPaletteProps) {
  const { tokens } = colorGroups[group]
  const values = useCssVariables(tokens.map((t) => t.name))
  const { copied, copy } = useCopyToClipboard()
  const [copiedName, setCopiedName] = useState<string | null>(null)

  const isStrip = group === 'brand'

  return (
    <div className={cn('my-6 grid gap-3', isStrip ? 'grid-cols-3 sm:grid-cols-6' : 'grid-cols-1 sm:grid-cols-3')}>
      {tokens.map((token) => (
        <button
          key={token.name}
          type="button"
          onClick={() => {
            setCopiedName(token.name)
            copy(`var(${token.name})`)
          }}
          title={`Copy var(${token.name})`}
          className="group overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] text-left transition-shadow hover:shadow-[var(--shadow-elevated)]"
        >
          <div className="relative h-16 border-b border-[var(--color-border)]" style={{ background: `var(${token.name})` }}>
            {copied && copiedName === token.name && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                <Check size={16} />
              </span>
            )}
          </div>
          <div className="space-y-0.5 p-2.5">
            <p className="font-[family-name:var(--font-heading)] text-xs font-semibold text-[var(--color-text-primary)]">{token.label}</p>
            <p className="text-[length:var(--font-size-tiny)] uppercase tracking-wide text-[var(--color-text-muted)]">{values[token.name] || '—'}</p>
            {token.usage && !isStrip && <p className="text-xs text-[var(--color-text-secondary)]">{token.usage}</p>}
          </div>
        </button>
      ))}
    </div>
  )
}
