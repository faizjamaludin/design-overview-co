import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Loader2, Search } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { CheckBox } from '@/components/access-levels/CheckBox'
import { cn } from '@/lib/utils'
import type { PullRecord } from './pullTypes'

interface PullFromRecordDrawerProps<T> {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  /** Extra control above the search box, e.g. which project to read from. */
  toolbar?: ReactNode
  /** Says what will be created, shown above the buttons. */
  willCreate?: string
  /** One record only when false. */
  multiple?: boolean
  emptyMessage?: string
  /** Called with the typed text (empty on open). */
  search: (query: string) => Promise<PullRecord<T>[]>
  confirmLabel: (count: number) => string
  /** Throw to keep the drawer open; the caller shows the error. */
  onPull: (records: PullRecord<T>[]) => Promise<void>
}

function Body<T>({ onOpenChange, toolbar, description, willCreate, multiple = true, emptyMessage = 'No records found.', search, confirmLabel, onPull }: Omit<PullFromRecordDrawerProps<T>, 'open' | 'title'>) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<PullRecord<T>[]>([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [picked, setPicked] = useState<Map<string, PullRecord<T>>>(new Map())
  const [pulling, setPulling] = useState(false)
  const requestId = useRef(0)
  const trimmed = query.trim()

  useEffect(() => {
    const id = ++requestId.current
    const timer = setTimeout(() => {
      setLoading(true)
      setFailed(false)
      search(trimmed)
        .then((r) => { if (requestId.current === id) setResults(r) })
        .catch(() => { if (requestId.current === id) { setResults([]); setFailed(true) } })
        .finally(() => { if (requestId.current === id) setLoading(false) })
    }, trimmed ? 300 : 0)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trimmed])

  function toggle(rec: PullRecord<T>) {
    setPicked((prev) => {
      const next = multiple ? new Map(prev) : new Map<string, PullRecord<T>>()
      if (prev.has(rec.id)) next.delete(rec.id)
      else next.set(rec.id, rec)
      return next
    })
  }

  async function submit() {
    setPulling(true)
    try {
      await onPull([...picked.values()])
      onOpenChange(false)
    } catch {
      // the caller shows the error and the drawer stays open
    } finally {
      setPulling(false)
    }
  }

  return (
    <>
      <SheetHeader className="px-4 py-3 border-b border-[var(--color-border)] space-y-0.5 text-left">
        <SheetDescription className={description ? undefined : 'sr-only'}>{description ?? 'Choose records to pull.'}</SheetDescription>
      </SheetHeader>
      <div className="px-4 py-3 border-b border-[var(--color-border)] space-y-2">
        {toolbar}
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search…"
            className="h-9 pointer-coarse:min-h-10 w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] pl-9 pr-8 text-sm font-[var(--font-body)] outline-none focus:ring-2 focus:ring-[var(--color-brand-600)]"
          />
          {loading && <Loader2 size={13} className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-[var(--color-brand-500)]" />}
        </div>
      </div>
      <div role="listbox" aria-multiselectable={multiple} className="flex-1 min-h-0 overflow-y-auto">
        {results.length === 0 && !loading && (
          <p className="px-4 py-10 text-center text-xs text-[var(--color-text-muted)]">{failed ? 'Could not load the list.' : emptyMessage}</p>
        )}
        {results.map((rec) => {
          const on = picked.has(rec.id)
          return (
            <div
              key={rec.id}
              role="option"
              aria-selected={on}
              tabIndex={0}
              onClick={() => toggle(rec)}
              onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(rec) } }}
              className={cn(
                'flex items-center gap-3 px-4 py-2.5 pointer-coarse:min-h-12 cursor-pointer border-b border-[var(--color-border-subtle)] transition-colors hover:bg-[var(--color-brand-50)]',
                on && 'bg-[var(--color-brand-50)]',
              )}
            >
              <CheckBox state={on ? 'checked' : 'unchecked'} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-[var(--color-text-primary)]">{rec.title}</span>
                {rec.subtitle && <span className="block truncate text-[11px] text-[var(--color-text-muted)]">{rec.subtitle}</span>}
              </span>
              {rec.detail && <span className="shrink-0 text-xs font-medium text-[var(--color-text-secondary)]">{rec.detail}</span>}
            </div>
          )
        })}
      </div>
      <div className="border-t border-[var(--color-border)] px-4 py-3 space-y-2" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        {willCreate && <p className="text-[11px] text-[var(--color-text-muted)]">{willCreate}</p>}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-[var(--color-text-muted)]">{picked.size} selected</span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => onOpenChange(false)} disabled={pulling}>Cancel</Button>
            <Button size="sm" disabled={picked.size === 0 || pulling} onClick={submit} className="bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white">
              {pulling ? 'Pulling…' : confirmLabel(picked.size)}
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

export default function PullFromRecordDrawer<T>({ open, onOpenChange, title, ...rest }: PullFromRecordDrawerProps<T>) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col">
        <SheetTitle className="px-4 pt-4 text-sm font-semibold font-[var(--font-heading)]">{title}</SheetTitle>
        <Body {...rest} onOpenChange={onOpenChange} />
      </SheetContent>
    </Sheet>
  )
}
