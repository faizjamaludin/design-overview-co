import { useEffect, useRef, useState } from 'react'
import { Check, ChevronsUpDown, Loader2, Plus, Search, X } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import AutoFillBadge from './AutoFillBadge'
import { canCreate, filterOptions, type SmartOption } from './smartSelectHelpers'

interface SmartSelectProps {
  value: string
  onValueChange: (value: string, option?: SmartOption) => void
  /** A fixed list, filtered as the user types. */
  options?: SmartOption[]
  /** A lookup run (debounced) as the user types. Use instead of options for long lists. */
  search?: (query: string) => Promise<SmartOption[]>
  /** Text for the current value when it was not picked in this session (async mode). */
  selectedLabel?: string
  /** Adds an "Add" row for a name that is not in the list. Resolve with the new option. */
  onCreate?: (name: string) => Promise<SmartOption>
  createLabel?: (name: string) => string
  /** The value was filled in from somewhere. Shows the source and a reset when it is changed. */
  autoFill?: { source: string; defaultValue: string }
  placeholder?: string
  searchPlaceholder?: string
  emptyMessage?: string
  clearable?: boolean
  disabled?: boolean
  debounceMs?: number
  className?: string
}

export default function SmartSelect({
  value,
  onValueChange,
  options,
  search,
  selectedLabel,
  onCreate,
  createLabel = (name) => `Add "${name}"`,
  autoFill,
  placeholder = 'Select…',
  searchPlaceholder = 'Search…',
  emptyMessage = 'No results found.',
  clearable = false,
  disabled,
  debounceMs = 300,
  className,
}: SmartSelectProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [remote, setRemote] = useState<SmartOption[]>([])
  const [loading, setLoading] = useState(false)
  const [picked, setPicked] = useState<SmartOption | null>(null)
  const [creating, setCreating] = useState(false)
  const [createError, setCreateError] = useState('')
  const requestId = useRef(0)

  const trimmed = query.trim()
  const shown = search ? remote : filterOptions(options ?? [], query)
  const known = [...(options ?? []), ...remote, ...(picked ? [picked] : [])]
  const current = known.find((o) => o.value === value)
  const label = value ? (current?.label ?? selectedLabel ?? '') : ''

  useEffect(() => {
    if (!search || !open) return
    const id = ++requestId.current
    const timer = setTimeout(() => {
      setLoading(true)
      search(trimmed)
        .then((r) => { if (requestId.current === id) setRemote(r) })
        .catch(() => { if (requestId.current === id) setRemote([]) })
        .finally(() => { if (requestId.current === id) setLoading(false) })
    }, trimmed ? debounceMs : 0)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trimmed, open])

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (!next) {
      setQuery('')
      setCreateError('')
    }
  }

  function choose(option: SmartOption) {
    setPicked(option)
    onValueChange(option.value, option)
    handleOpenChange(false)
  }

  async function create() {
    if (!onCreate || creating) return
    setCreating(true)
    setCreateError('')
    try {
      choose(await onCreate(trimmed))
    } catch {
      setCreateError('Could not add it. Try again.')
    } finally {
      setCreating(false)
    }
  }

  const showCreate = !!onCreate && !loading && canCreate(query, search ? remote : (options ?? []))

  return (
    <div className="space-y-1.5">
      {/* modal: without it a surrounding dialog swallows wheel and touch scrolling of the list */}
      <Popover modal open={open} onOpenChange={handleOpenChange}>
        <div className="relative">
          <PopoverTrigger asChild>
            <button
              type="button"
              role="combobox"
              aria-expanded={open}
              aria-haspopup="listbox"
              disabled={disabled}
              className={cn(
                'flex h-9 pointer-coarse:min-h-10 w-full items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm font-[var(--font-body)] text-[var(--color-text-primary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-600)] focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50',
                clearable && value && 'pr-14',
                className,
              )}
            >
              <span className={cn('truncate text-left', !label && 'text-[var(--color-text-faint)]')}>{label || placeholder}</span>
              <ChevronsUpDown size={14} className="shrink-0 text-[var(--color-text-muted)]" />
            </button>
          </PopoverTrigger>
          {clearable && value && !disabled && (
            <button
              type="button"
              aria-label="Clear"
              onClick={() => { setPicked(null); onValueChange('') }}
              className="absolute right-8 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-[var(--radius-xs)] text-[var(--color-text-muted)] hover:bg-[var(--color-brand-50)] hover:text-[var(--color-brand-700)]"
            >
              <X size={12} />
            </button>
          )}
        </div>
        <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] p-0 overflow-hidden">
          <div className="flex items-center gap-2 px-3 py-2 border-b border-[var(--color-border)]">
            <Search size={13} className="text-[var(--color-text-muted)] shrink-0" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="flex-1 bg-transparent text-xs font-[var(--font-body)] outline-none text-[var(--color-text-primary)] placeholder:text-[var(--color-text-faint)]"
            />
            {loading && <Loader2 size={13} className="animate-spin text-[var(--color-brand-500)] shrink-0" />}
          </div>
          <div role="listbox" className="max-h-56 overflow-y-auto p-1">
            {shown.length === 0 && !showCreate && (
              <p className="px-3 py-4 text-center text-xs text-[var(--color-text-muted)]">{loading ? 'Searching…' : emptyMessage}</p>
            )}
            {shown.map((opt, i) => (
              <div key={opt.value}>
                {opt.group && opt.group !== shown[i - 1]?.group && (
                  <p className="px-2 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">{opt.group}</p>
                )}
                <button
                  type="button"
                  role="option"
                  aria-selected={opt.value === value}
                  onClick={() => choose(opt)}
                  className={cn(
                    'flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-2 py-1.5 pointer-coarse:min-h-10 text-left text-xs transition-colors hover:bg-[var(--color-brand-50)] hover:text-[var(--color-brand-700)]',
                    opt.value === value && 'bg-[var(--color-brand-50)] text-[var(--color-brand-700)]',
                  )}
                >
                  <Check size={12} className={cn('shrink-0', opt.value === value ? 'opacity-100' : 'opacity-0')} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">{opt.label}</span>
                    {opt.sublabel && <span className="block truncate text-[10px] text-[var(--color-text-muted)]">{opt.sublabel}</span>}
                  </span>
                </button>
              </div>
            ))}
            {showCreate && (
              <div className={cn(shown.length > 0 && 'mt-1 border-t border-[var(--color-border-subtle)] pt-1')}>
                <button
                  type="button"
                  disabled={creating}
                  onClick={create}
                  className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-2 py-1.5 pointer-coarse:min-h-10 text-left text-xs font-medium text-[var(--color-brand-600)] transition-colors hover:bg-[var(--color-brand-50)] disabled:opacity-50"
                >
                  {creating ? <Loader2 size={12} className="animate-spin" /> : <Plus size={12} />}
                  <span className="truncate">{createLabel(trimmed)}</span>
                </button>
                {createError && <p className="px-2 pb-1 text-[10px] text-[var(--color-error)]" role="alert">{createError}</p>}
              </div>
            )}
          </div>
        </PopoverContent>
      </Popover>
      {autoFill && (
        <AutoFillBadge
          source={autoFill.source}
          overridden={value !== autoFill.defaultValue}
          onReset={() => { setPicked(null); onValueChange(autoFill.defaultValue) }}
        />
      )}
    </div>
  )
}
