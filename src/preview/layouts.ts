/** slug → the path it opens at inside the preview shell. The slug is also the file name in examples/layout. */
export const layoutPaths = {
  'app-shell': '/support',
  dashboard: '/dashboard',
  list: '/projects',
  detail: '/claims/CLM-001',
  form: '/projects/new',
  kanban: '/crm',
} as const

export type LayoutSlug = keyof typeof layoutPaths
