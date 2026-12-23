import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ms-MY', {
    style: 'currency',
    currency: 'MYR',
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(date: string | Date | null | undefined): string {
  if (date === null || date === undefined || date === '') return '—'
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return '—'
  return new Intl.DateTimeFormat('en-MY', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d)
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`
}

export function initials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

export function truncate(str: string, max: number): string {
  return str.length > max ? `${str.slice(0, max)}…` : str
}

export function isExpiringSoon(dateStr: string | null | undefined, days = 60): boolean {
  if (!dateStr) return false
  const diff = (new Date(dateStr).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  return diff >= 0 && diff <= days
}

export function formatCurrencyCompact(n: number): string {
  if (n >= 1_000_000_000) return `RM ${(n / 1_000_000_000).toFixed(2)}B`
  if (n >= 1_000_000) return `RM ${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000) return `RM ${(n / 1_000).toFixed(1)}k`
  return `RM ${n.toFixed(0)}`
}

// The API wraps responses as { success, data }. Returns the inner payload, or the body itself if unwrapped.
export function unwrapData<T>(body: unknown): T {
  const wrapped = (body as { data?: unknown } | null)?.data
  return (wrapped !== undefined ? wrapped : body) as T
}

// Lists come back as { items } (claims) or { data } (everything else). Always returns an array.
export function unwrapItems<T>(body: unknown): T[] {
  const b = body as { items?: unknown; data?: unknown } | null
  const list = b?.items ?? b?.data ?? body
  return Array.isArray(list) ? (list as T[]) : []
}
