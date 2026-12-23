export function describeDraftTime(iso: string, now: Date = new Date()): string {
  const at = new Date(iso)
  if (Number.isNaN(at.getTime())) return ''
  const time = at.toLocaleTimeString('en-MY', { hour: 'numeric', minute: '2-digit' })
  if (at.toDateString() === now.toDateString()) return `today at ${time}`
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (at.toDateString() === yesterday.toDateString()) return `yesterday at ${time}`
  return `${at.toLocaleDateString('en-MY', { day: 'numeric', month: 'short' })} at ${time}`
}
