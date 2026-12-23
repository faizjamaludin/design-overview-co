import { useEffect, useRef, useState } from 'react'
import { Check, ChevronsUpDown, Loader2, Search } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'

export interface AsyncSearchOption {
  id: string
  label: string
  sublabel?: string
}

interface AsyncSearchSelectProps {
  /** Currently selected option id (empty string = none selected) */
  value: string
  /** Text shown on the trigger for the current selection */
  displayValue: string
  onSelect: (option: AsyncSearchOption) => void
  /** Debounced async lookup — called with the trimmed query string */
  search: (query: string) => Promise<AsyncSearchOption[]>
  placeholder?: string
  emptyMessage?: string
  /** Minimum characters typed before a search fires */
  minChars?: number
  debounceMs?: number
  disabled?: boolean
  className?: string
}

// ── Search-as-you-type combobox ────────────────────────────────────────────
// Radix Popover + a debounced async lookup — never preloads the full option
// list. Mirrors the Radix Select trigger styling (h-8, text-xs) and exposes
// combobox/listbox/option ARIA roles so it matches the native Select's
// interaction model.

export default function AsyncSearchSelect({
  value,
  displayValue,
  onSelect,
  search,
  placeholder = 'Search…',
  emptyMessage = 'No results found.',
  minChars = 1,
  debounceMs = 300,
  disabled,
  className,
}: AsyncSearchSelectProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [options, setOptions] = useState<AsyncSearchOption[]>([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const requestId = useRef(0)

  const trimmedQuery = query.trim()
  const belowMinChars = trimmedQuery.length < minChars

  useEffect(() => {
    if (!open || belowMinChars) return
    const id = ++requestId.current
    const timer = setTimeout(() => {
      setLoading(true)
      search(trimmedQuery)
        .then((results) => {
          if (requestId.current !== id) return
          setOptions(results)
          setHasSearched(true)
        })
        .catch(() => {
          if (requestId.current !== id) return
          setOptions([])
          setHasSearched(true)
        })
        .finally(() => {
          if (requestId.current === id) setLoading(false)
        })
    }, debounceMs)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trimmedQuery, open, belowMinChars, debounceMs])

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (!next) setQuery('')
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          disabled={disabled}
          className={cn(
            'flex h-8 pointer-coarse:min-h-10 w-full items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-xs font-[var(--font-body)] text-[var(--color-text-primary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-600)] focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50',
            className,
          )}
        >
          <span className={cn('truncate text-left', !displayValue && 'text-[var(--color-text-muted)]')}>
            {displayValue || placeholder}
          </span>
          <ChevronsUpDown size={13} className="shrink-0 text-[var(--color-text-muted)]" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-[var(--radix-popover-trigger-width)] p-0 overflow-hidden"
      >
        <div className="flex items-center gap-2 px-3 py-2 border-b border-[var(--color-border)]">
          <Search size={13} className="text-[var(--color-text-muted)] shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-xs font-[var(--font-body)] outline-none text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]"
          />
          {loading && <Loader2 size={13} className="animate-spin text-[var(--color-brand-500)] shrink-0" />}
        </div>
        <div role="listbox" className="max-h-56 overflow-y-auto p-1">
          {belowMinChars ? (
            <p className="px-3 py-4 text-center text-xs text-[var(--color-text-muted)]">Type to search…</p>
          ) : loading && options.length === 0 ? (
            <p className="px-3 py-4 text-center text-xs text-[var(--color-text-muted)]">Searching…</p>
          ) : options.length === 0 && hasSearched ? (
            <p className="px-3 py-4 text-center text-xs text-[var(--color-text-muted)]">{emptyMessage}</p>
          ) : (
            options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="option"
                aria-selected={opt.id === value}
                onClick={() => {
                  onSelect(opt)
                  setOpen(false)
                  setQuery('')
                }}
                className={cn(
                  'flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-2 py-1.5 text-left text-xs transition-colors hover:bg-[var(--color-brand-50)] hover:text-[var(--color-brand-700)]',
                  opt.id === value && 'bg-[var(--color-brand-50)] text-[var(--color-brand-700)]',
                )}
              >
                <Check size={12} className={cn('shrink-0', opt.id === value ? 'opacity-100' : 'opacity-0')} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{opt.label}</span>
                  {opt.sublabel && (
                    <span className="block truncate text-[10px] text-[var(--color-text-muted)]">{opt.sublabel}</span>
                  )}
                </span>
              </button>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
