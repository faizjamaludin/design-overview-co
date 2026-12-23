const DATE_PART = /^(\d{4})-(\d{2})-(\d{2})/

function utcDay(iso: string): number | null {
  const m = DATE_PART.exec(iso)
  // The API sends 0001-01-01 for a date that was never set.
  if (!m || Number(m[1]) < 1900) return null
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 86_400_000
}

/** Whole days from one date to another. Times of day are ignored. Null when either is not a date. */
export function daysBetween(from: string, to: string): number | null {
  const a = utcDay(from)
  const b = utcDay(to)
  return a === null || b === null ? null : Math.round(b - a)
}

/** Moves a date by a number of days and returns YYYY-MM-DD. Null when the input is not a date. */
export function shiftIsoDate(iso: string, days: number): string | null {
  const day = utcDay(iso)
  if (day === null) return null
  return new Date((day + days) * 86_400_000).toISOString().slice(0, 10)
}

/** "Copy of X", without stacking a second "Copy of". */
export function copyName(name: string): string {
  const base = name.trim()
  return /^copy of /i.test(base) ? base : `Copy of ${base}`
}
