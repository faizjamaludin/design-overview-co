export interface SmartOption {
  value: string
  label: string
  /** Second line, e.g. the person's role under a client. */
  sublabel?: string
  /** Options are listed in the order given; a heading shows where the group changes. */
  group?: string
}

export function filterOptions(options: SmartOption[], query: string): SmartOption[] {
  const q = query.trim().toLowerCase()
  if (!q) return options
  return options.filter((o) => `${o.label} ${o.sublabel ?? ''}`.toLowerCase().includes(q))
}

export function canCreate(query: string, options: SmartOption[]): boolean {
  const q = query.trim().toLowerCase()
  return q.length > 0 && !options.some((o) => o.label.trim().toLowerCase() === q)
}

