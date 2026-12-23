import { useState } from 'react'
import { FileText, FolderOpen, MapPin, Save } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import FormField from '@/components/shared/FormField'
import { InfoTip } from '@/components/shared/InfoTip'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { Card, PageHeader } from './parts'

export default function FormLayout() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  function save() {
    if (!name.trim()) {
      setError('Project name is required.')
      return
    }
    toast.success('Project created.')
    navigate('/projects')
  }

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="New Project"
        subtitle="Projects › New Project"
        icon={FolderOpen}
        back="/projects"
        actions={
          <>
            <Button size="sm" variant="outline"><FileText size={13} />Save as Draft</Button>
            <Button size="sm" onClick={save}><Save size={13} />Create Project</Button>
          </>
        }
      />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
        <Card title="Project Information" icon={FolderOpen}>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField label="Project Name" required error={error}>
              <Input value={name} onChange={(e) => { setName(e.target.value); setError('') }} placeholder="Enter project name" className={cn('h-8 text-xs', error && 'border-[var(--color-error)]')} />
            </FormField>
            <FormField label="Project Code" hint={<InfoTip text="Leave empty and a code is auto-generated on save." />}>
              <Input placeholder="Optional" className="h-8 text-xs tracking-wide" />
            </FormField>
            <FormField label="Contract Type" required>
              <Select>
                <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Select..." /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="lump" className="text-xs">Lump Sum</SelectItem>
                  <SelectItem value="remeasure" className="text-xs">Remeasurement</SelectItem>
                </SelectContent>
              </Select>
            </FormField>
          </div>
        </Card>
        <Card title="Site" icon={MapPin}>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Site Address" className="sm:col-span-2">
              <Textarea placeholder="e.g. Lot 12, Jalan Contoh" />
            </FormField>
            <FormField label="Start Date"><Input type="date" className="h-8 text-xs" /></FormField>
            <FormField label="Completion Date"><Input type="date" className="h-8 text-xs" /></FormField>
          </div>
        </Card>
      </div>
    </div>
  )
}
