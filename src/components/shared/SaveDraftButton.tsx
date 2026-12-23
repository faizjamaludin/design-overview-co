import { HardDriveDownload } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import type { FieldDraft } from '@/hooks/useFieldDraft'

export default function SaveDraftButton<T>({ draft }: { draft: FieldDraft<T> }) {
  function save() {
    if (draft.pending) toast.error('Restore or discard the earlier draft first.')
    else if (draft.saveNow()) toast.success('Draft saved on this device. It has not been sent.')
    else toast.error('There is nothing to save yet.')
  }

  return <Button size="sm" variant="outline" onClick={save}><HardDriveDownload size={13} />Save Draft</Button>
}
