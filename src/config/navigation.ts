export type SectionId = 'overview' | 'foundation' | 'components' | 'shared'

export interface NavItem {
  title: string
  slug: string
  description: string
}

export interface NavSection {
  id: SectionId
  title: string
  items: NavItem[]
}

/**
 * Single source of truth for the docs. Each item maps to
 * `src/content/{section.id}/{item.slug}.mdx` and the route `/docs/{section.id}/{item.slug}`.
 */
export const navigation: NavSection[] = [
  {
    id: 'overview',
    title: 'Overview',
    items: [
      { title: 'Introduction', slug: 'introduction', description: 'What this site documents and how it is organised.' },
      { title: 'Known Gaps', slug: 'known-gaps', description: 'Where the ConstructOS code differs from its own UI rules.' },
    ],
  },
  {
    id: 'foundation',
    title: 'Foundation',
    items: [
      { title: 'Colour', slug: 'colour', description: 'Brand, surface, text and semantic colour tokens.' },
      { title: 'Typography', slug: 'typography', description: 'Poppins and Inter, and the sizes in use.' },
      { title: 'Spacing', slug: 'spacing', description: 'The spacing steps used for padding and gaps.' },
      { title: 'Layout', slug: 'layout', description: 'The app shell and the page layouts: dashboard, list, detail, form and Kanban.' },
      { title: 'Radius', slug: 'radius', description: 'Corner radius tokens.' },
      { title: 'Shadow', slug: 'shadow', description: 'A flat style: borders separate, shadows are for floating layers.' },
      { title: 'Iconography', slug: 'iconography', description: 'Lucide icons and the sizes in use.' },
    ],
  },
  {
    id: 'components',
    title: 'Components',
    items: [
      { title: "Accordion", slug: 'accordion', description: "Collapsible sections." },
      { title: "Avatar", slug: 'avatar', description: "A person’s picture or initials." },
      { title: "Badge", slug: 'badge', description: "A flat chip for a category or a state." },
      { title: "Button", slug: 'button', description: "Triggers an action." },
      { title: "Checkbox", slug: 'checkbox', description: "A single on or off choice." },
      { title: "Dialog", slug: 'dialog', description: "A window over the page." },
      { title: "Dropdown Menu", slug: 'dropdown-menu', description: "A menu of actions opened from a button." },
      { title: "Input", slug: 'input', description: "A single-line text field, with its label and error." },
      { title: "Popover", slug: 'popover', description: "A floating panel anchored to a trigger." },
      { title: "Progress", slug: 'progress', description: "How far something has got." },
      { title: "Scroll Area", slug: 'scroll-area', description: "A box with its own styled scrollbar." },
      { title: "Select", slug: 'select', description: "Pick one value from a fixed list." },
      { title: "Separator", slug: 'separator', description: "A dividing line." },
      { title: "Sheet", slug: 'sheet', description: "A panel that slides in from an edge." },
      { title: "Skeleton", slug: 'skeleton', description: "Placeholders while data loads." },
      { title: "Switch", slug: 'switch', description: "Turns a setting on or off." },
      { title: "Table", slug: 'table', description: "Rows of records in columns." },
      { title: "Tabs", slug: 'tabs', description: "Switch between related panels." },
      { title: "Textarea", slug: 'textarea', description: "A multi-line text field." },
      { title: "Tooltip", slug: 'tooltip', description: "A short label on hover or focus." },
    ],
  },
  {
    id: 'shared',
    title: 'Shared',
    items: [
      { title: "Async Search Select", slug: 'async-search-select', description: "A compact search-as-you-type picker." },
      { title: "Auto Fill Badge", slug: 'auto-fill-badge', description: "Says where a filled-in value came from." },
      { title: "Clone and Shift Dialog", slug: 'clone-and-shift-dialog', description: "Duplicates a record and moves all its dates together." },
      { title: "Confirm Dialog", slug: 'confirm-dialog', description: "Asks the user to confirm before an action runs." },
      { title: "Count Badge", slug: 'count-badge', description: "A small count beside a tab or toggle label." },
      { title: "Date Offset Chips", slug: 'date-offset-chips', description: "Sets a date a few days, months or a year ahead." },
      { title: "Document Viewer", slug: 'document-viewer', description: "Views or edits a document with OnlyOffice." },
      { title: "Empty State", slug: 'empty-state', description: "Explains why a list is empty and what to do next." },
      { title: "Field", slug: 'field', description: "A minimal label and control wrapper." },
      { title: "Field Drafts", slug: 'field-draft', description: "Keeps a half-filled form on the device when the connection drops." },
      { title: "File Dropzone", slug: 'file-dropzone', description: "Choose or drop one file." },
      { title: "Fill Layout", slug: 'fill-layout', description: "Makes tab content reach the bottom of the screen." },
      { title: "Info Row", slug: 'info-row', description: "A read-only label and value." },
      { title: "Info Tip", slug: 'info-tip', description: "An info icon with a hint." },
      { title: "Pagination", slug: 'pagination', description: "Moves between pages of a list." },
      { title: "Postcode and State", slug: 'postcode-state-fields', description: "Fills the Malaysian state from the postcode." },
      { title: "Project and Client Select", slug: 'record-selects', description: "Pickers that return a record’s id." },
      { title: "Pull From Record Drawer", slug: 'pull-from-record-drawer', description: "Copies lines from existing records into the current one." },
      { title: "Quick Chips", slug: 'quick-chips', description: "One-tap common values." },
      { title: "Searchable Select", slug: 'searchable-select', description: "A fixed list with a search box." },
      { title: "Smart Select", slug: 'smart-select', description: "Search, add new and auto-fill in one picker." },
      { title: "Stat Card", slug: 'stat-card', description: "One headline figure with an optional trend." },
    ],
  },
]

export interface DocPageEntry extends NavItem {
  section: NavSection
  href: string
}

export const docHref = (sectionId: SectionId, slug: string) => `/docs/${sectionId}/${slug}`

/** All pages flattened in sidebar order — used for routes, search and prev/next links. */
export const docPages: DocPageEntry[] = navigation.flatMap((section) =>
  section.items.map((item) => ({ ...item, section, href: docHref(section.id, item.slug) })),
)
