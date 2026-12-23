import SmartSelect from './SmartSelect'
import { searchClientProfiles } from '@/components/projects/searchLookups'
import { profilesService } from '@/services'
import { unwrapData } from '@/lib/utils'

interface Props {
  /** Client profile id, or ''. */
  value: string
  /** The client's name, for a value that was not picked here. */
  name?: string
  onChange: (id: string, name: string) => void
  /** Replaces the default lookup, e.g. to note each result's phone number. */
  search?: typeof searchClientProfiles
  className?: string
}

export default function ClientSelect({ value, name, onChange, search = searchClientProfiles, className }: Props) {
  async function create(companyName: string) {
    const res = await profilesService.create({ companyName, profileType: 'client' })
    return { value: unwrapData<{ id: string }>(res.data).id, label: companyName }
  }

  return (
    <SmartSelect
      value={value}
      selectedLabel={name}
      onValueChange={(id, option) => onChange(id, option?.label ?? '')}
      search={async (q) => (await search(q)).map((o) => ({ value: o.id, label: o.label, sublabel: o.sublabel }))}
      onCreate={create}
      createLabel={(n) => `New client "${n}"`}
      placeholder="Select a client…"
      searchPlaceholder="Search clients…"
      className={className}
    />
  )
}
