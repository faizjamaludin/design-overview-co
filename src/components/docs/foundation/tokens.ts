export interface TokenGroup {
  title: string
  tokens: { name: string; label: string; usage?: string }[]
}

const brandSteps = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']

export type ColorGroupId = 'brand' | 'surface' | 'text' | 'semantic' | 'status'

const token = (label: string, usage: string) => ({ name: `--color-${label}`, label, usage })

export const colorGroups: Record<ColorGroupId, TokenGroup> = {
  brand: {
    title: 'Brand',
    tokens: brandSteps.map((step) => ({ name: `--color-brand-${step}`, label: step })),
  },
  surface: {
    title: 'Surface & border',
    tokens: [
      token('canvas', 'Page background'),
      token('surface', 'Inputs and select triggers'),
      token('surface-raised', 'Cards, dialogs, popovers'),
      token('surface-overlay', 'Sidebar, table head, recessed panels'),
      token('nav-on', 'Active navigation item, ghost hover'),
      token('neutral-bg', 'Neutral badge'),
      token('border', 'Default borders'),
      token('border-subtle', 'Row dividers'),
    ],
  },
  text: {
    title: 'Text',
    tokens: [
      token('text-primary', 'Headings, body copy'),
      token('text-secondary', 'Labels, descriptions'),
      token('text-muted', 'Hints, table headings'),
      token('text-faint', 'Placeholders only'),
      token('text-inverse', 'Text on dark fills'),
    ],
  },
  semantic: {
    title: 'Semantic',
    tokens: ['success', 'warning', 'error', 'info'].flatMap((state) => [
      token(state, 'Text, icons'),
      token(`${state}-bg`, 'Background'),
    ]),
  },
  status: {
    title: 'Status borders',
    tokens: ['green', 'blue', 'yellow', 'red'].map((c) => token(`status-${c}-border`, `Border of a ${c} state`)),
  },
}

export const radiusTokens = [
  { name: '--radius-xs', value: '4px', usage: 'Badges, small icon buttons' },
  { name: '--radius-sm', value: '4px', usage: 'Buttons, inputs, selects, nav items' },
  { name: '--radius-md', value: '6px', usage: 'Cards, list rows, accordions, dropdowns' },
  { name: '--radius-lg', value: '8px', usage: 'Modals, document sheets, large panels' },
  { name: '--radius-xl', value: '8px', usage: 'Feature cards' },
  { name: '--radius-2xl', value: '12px', usage: 'Hero sections' },
  { name: '--radius-pill', value: '999px', usage: 'Count pills' },
]

export const spacingTokens = [
  { step: '1', value: 4, usage: 'Tight stacks' },
  { step: '1.5', value: 6, usage: 'Label to its field, icon to tab text' },
  { step: '2', value: 8, usage: 'Button groups, icon to button text' },
  { step: '2.5', value: 10, usage: 'Card header icon to title' },
  { step: '3', value: 12, usage: 'Card header padding, stats grid gap' },
  { step: '4', value: 16, usage: 'Card body padding, table cells' },
  { step: '5', value: 20, usage: 'Between page sections' },
  { step: '6', value: 24, usage: 'Page padding' },
]

export const shadowTokens = [
  { name: '--shadow-elevated', usage: 'Dropdowns, popovers, selects' },
  { name: '--shadow-modal', usage: 'Dialogs and sheets' },
]

export const iconSizes = [
  { size: 11, usage: 'Trend arrows' },
  { size: 12, usage: 'Check marks, chips' },
  { size: 13, usage: 'Tabs, info tips' },
  { size: 14, usage: 'Buttons, card headers' },
  { size: 16, usage: 'Sidebar items' },
  { size: 20, usage: 'Larger actions' },
]

export const typeScale = [
  { label: 'text-xl', className: 'text-xl', px: '20px', font: 'heading', weight: 'font-semibold', usage: 'Stat value' },
  { label: 'text-sm', className: 'text-sm', px: '14px', font: 'heading', weight: 'font-semibold', usage: 'Card and dialog title' },
  { label: 'text-sm', className: 'text-sm', px: '14px', font: 'body', weight: 'font-normal', usage: 'Body copy, select value' },
  { label: 'text-[13px]', className: 'text-[13px]', px: '13px', font: 'body', weight: 'font-normal', usage: 'Buttons and inputs' },
  { label: 'text-xs', className: 'text-xs', px: '12px', font: 'body', weight: 'font-normal', usage: 'Table cells, labels, badges, tabs' },
  { label: 'text-[10px]', className: 'text-[10px]', px: '10px', font: 'body', weight: 'font-semibold', usage: 'Count pills' },
] as const
