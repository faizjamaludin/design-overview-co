export type PermissionType = 'Read' | 'Write' | 'Delete'
export type CheckState = 'checked' | 'unchecked' | 'indeterminate'

export interface Permission {
  key: string
  label: string
  type: PermissionType
}

export interface ModuleSection {
  key: string
  label: string
  permissions: Permission[]
}

export interface AccessLevelModule {
  key: string
  label: string
  sections: ModuleSection[]
}

export interface AccessLevel {
  id: string
  name: string
  description: string
  userCount?: number
  isSystem: boolean
  permissions: Record<string, boolean>
}
