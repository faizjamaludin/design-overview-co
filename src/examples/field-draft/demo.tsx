import { useState } from 'react'
import FieldDraftBar from '@/components/shared/FieldDraftBar'
import SaveDraftButton from '@/components/shared/SaveDraftButton'
import { Textarea } from '@/components/ui/textarea'
import { useFieldDraft } from '@/hooks/useFieldDraft'

export default function FieldDraftDemo() {
  const [notes, setNotes] = useState('')
  const draft = useFieldDraft('docs-demo', { notes })
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <FieldDraftBar draft={draft} onRestore={(data) => setNotes(data.notes)} />
      <Textarea aria-label="Site notes" placeholder="Type, then reload the page" value={notes} onChange={(e) => setNotes(e.target.value)} />
      <div><SaveDraftButton draft={draft} /></div>
    </div>
  )
}
