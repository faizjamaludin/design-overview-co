import { useEffect, useState } from 'react'
import SmartSelect from './SmartSelect'
import { projectsService } from '@/services'
import type { CreateProjectRequest } from '@/services/projects'
import { unwrapData, unwrapItems } from '@/lib/utils'

const NONE = '__none__'

interface ProjectSelectProps {
  /** Selected project id, or '' for none. */
  value: string
  onChange: (projectId: string) => void
  placeholder?: string
  /** The "no project" row. Null when a project must be chosen. */
  noneLabel?: string | null
  /** Offers to add a project by name. For fields in a form, not for filters. */
  creatable?: boolean
  disabled?: boolean
}

// A project picker that yields the project's id (the API needs ids, never names).
export default function ProjectSelect({ value, onChange, placeholder = 'Select a project…', noneLabel = 'No project', creatable, disabled }: ProjectSelectProps) {
  const [projects, setProjects] = useState<{ id: string; name: string; sub?: string }[]>([])

  useEffect(() => {
    projectsService.getAll({ pageSize: 100 })
      .then((r) => setProjects(unwrapItems<{ id: string; projectName?: string; name?: string; projectCode?: string; clientName?: string }>(r.data)
        .map((p) => ({ id: p.id, name: p.projectName ?? p.name ?? p.id, sub: [p.projectCode, p.clientName].filter(Boolean).join(' · ') || undefined }))))
      .catch(() => setProjects([]))
  }, [])

  async function create(name: string) {
    // Only the name is needed; the rest is filled in on the project itself.
    const res = await projectsService.create({ projectName: name, clientName: '' } as CreateProjectRequest)
    const { id } = unwrapData<{ id: string }>(res.data)
    setProjects((prev) => [{ id, name }, ...prev])
    return { value: id, label: name }
  }

  const options = [
    ...(noneLabel === null ? [] : [{ value: NONE, label: noneLabel }]),
    ...projects.map((p) => ({ value: p.id, label: p.name, sublabel: p.sub })),
  ]

  return (
    <SmartSelect
      value={value || (noneLabel === null ? '' : NONE)}
      onValueChange={(v) => onChange(v === NONE ? '' : v)}
      options={options}
      onCreate={creatable ? create : undefined}
      createLabel={(name) => `New project "${name}"`}
      placeholder={placeholder}
      searchPlaceholder="Search projects…"
      disabled={disabled}
      className="h-8 text-xs"
    />
  )
}
