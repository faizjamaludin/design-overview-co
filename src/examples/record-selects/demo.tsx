import { useState } from 'react'
import ClientSelect from '@/components/shared/ClientSelect'
import { Field } from '@/components/shared/Field'
import ProjectSelect from '@/components/shared/ProjectSelect'

export default function RecordSelectsDemo() {
  const [project, setProject] = useState('')
  const [client, setClient] = useState({ id: '', name: '' })
  return (
    <div className="flex w-72 flex-col gap-4">
      <Field label="Project">
        <ProjectSelect value={project} onChange={setProject} creatable />
      </Field>
      <Field label="Client">
        <ClientSelect value={client.id} name={client.name} onChange={(id, name) => setClient({ id, name })} />
      </Field>
    </div>
  )
}
