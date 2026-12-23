export interface QuickChip {
  value: string
  label: string
}

export const UNIT_CHIPS: QuickChip[] = ['lot', 'm²', 'm³', 'm', 'nr', 'ls'].map((u) => ({ value: u, label: u }))

export const DATE_OFFSETS = ['+3d', '+7d', '+14d', '+30d', '+6m', '+1y'] as const

export const BULK_PASS_CHIP: QuickChip = { value: 'mark-all-remaining-pass', label: 'Mark All Remaining Pass' }

const OFFSET_RE = /^\+(\d+)([dmy])$/

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

export function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/** Adds an offset such as "+3d", "+6m" or "+1y" to a YYYY-MM-DD date. Months and years stop at the last day of a shorter month. */
export function shiftDate(base: string, offset: string): string | null {
  const m = OFFSET_RE.exec(offset)
  const b = /^(\d{4})-(\d{2})-(\d{2})$/.exec(base)
  if (!m || !b) return null
  const amount = Number(m[1])
  const y = Number(b[1])
  const mo = Number(b[2]) - 1
  const day = Number(b[3])
  if (m[2] === 'd') return toIsoDate(new Date(y, mo, day + amount))
  const months = m[2] === 'm' ? amount : amount * 12
  const target = new Date(y, mo + months, 1)
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
  target.setDate(Math.min(day, last))
  return toIsoDate(target)
}
