export type LeadStage = 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'TENDER' | 'WON' | 'LOST'
export type LeadSource = 'Referral' | 'Direct' | 'Tender Board' | 'LinkedIn'
export type ProjectType =
  | 'Residential'
  | 'Commercial'
  | 'Industrial'
  | 'Infrastructure'
  | 'Renovation / Fit-Out'
  | 'Government / Public Sector'
  | 'Mixed Development'

export interface Lead {
  id: string
  company: string
  contactName: string
  contactEmail: string
  phone: string
  value: number
  stage: LeadStage
  source: LeadSource | string
  assignedTo: string
  lastActivity: string
  notes: string
  tenderDeadline?: string
  designation?: string
  projectType?: ProjectType | string
  convertedProjectId?: string
}

export const DESIGNATIONS = ['Director', 'Project Manager', 'Quantity Surveyor', 'Engineer', 'Architect', 'Procurement', 'Finance']

export const STAGES: LeadStage[] = ['NEW', 'CONTACTED', 'QUALIFIED', 'TENDER', 'WON', 'LOST']

export const PROJECT_TYPES: ProjectType[] = [
  'Residential',
  'Commercial',
  'Industrial',
  'Infrastructure',
  'Renovation / Fit-Out',
  'Government / Public Sector',
  'Mixed Development',
]

export const LEAD_SOURCES = ['Referral', 'Direct', 'Tender Board', 'LinkedIn', 'Cold Call', 'Exhibition'] as const

export const stageColors: Record<LeadStage, string> = {
  NEW: 'bg-gray-100 text-gray-600',
  CONTACTED: 'bg-[var(--color-info-bg)] text-[var(--color-info)]',
  QUALIFIED: 'bg-[var(--color-warning-bg)] text-[var(--color-warning)]',
  TENDER: 'bg-[var(--color-brand-100)] text-[var(--color-brand-600)]',
  WON: 'bg-[var(--color-success-bg)] text-[var(--color-success)]',
  LOST: 'bg-[var(--color-error-bg)] text-[var(--color-error)]',
}

export const stageBorderColors: Record<LeadStage, string> = {
  NEW: 'border-gray-200',
  CONTACTED: 'border-blue-200',
  QUALIFIED: 'border-yellow-200',
  TENDER: 'border-[var(--color-brand-200)]',
  WON: 'border-green-200',
  LOST: 'border-red-200',
}

export const stageHeaderColors: Record<LeadStage, string> = {
  NEW: 'bg-gray-50 border-gray-200',
  CONTACTED: 'bg-[var(--color-info-bg)] border-blue-200',
  QUALIFIED: 'bg-[var(--color-warning-bg)] border-yellow-200',
  TENDER: 'bg-[var(--color-brand-50)] border-[var(--color-brand-200)]',
  WON: 'bg-[var(--color-success-bg)] border-green-200',
  LOST: 'bg-[var(--color-error-bg)] border-red-200',
}

export const stageLabelMap: Record<LeadStage, string> = {
  NEW: 'New',
  CONTACTED: 'Contacted',
  QUALIFIED: 'Qualified',
  TENDER: 'Tender',
  WON: 'Won',
  LOST: 'Lost',
}

export const sourceVariantMap: Record<string, 'outline' | 'info' | 'warning' | 'default' | 'secondary'> = {
  Referral: 'default',
  Direct: 'secondary',
  'Tender Board': 'info',
  LinkedIn: 'warning',
}
