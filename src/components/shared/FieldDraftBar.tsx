import { useState } from 'react'
import { CloudOff, FileClock, Save, Wifi } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import type { FieldDraft } from '@/hooks/useFieldDraft'
import { describeDraftTime } from './draftTime'

interface FieldDraftBarProps<T> {
  draft: FieldDraft<T>
  /** Receives the saved values when the user chooses Restore. */
  onRestore: (data: T) => void
  /** Sends the form. Offered once the connection is back; nothing is sent without the press. */
  onSend?: () => unknown
}

export default function FieldDraftBar<T>({ draft, onRestore, onSend }: FieldDraftBarProps<T>) {
  const online = useOnlineStatus()
  const [wasOffline, setWasOffline] = useState(false)
  if (!online && !wasOffline) setWasOffline(true)

  if (draft.pending) {
    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[var(--radius-md)] border border-[var(--color-brand-100)] bg-[var(--color-brand-50)] px-4 py-2.5" role="status">
        <FileClock size={15} className="shrink-0 text-[var(--color-brand-500)]" />
        <p className="min-w-0 flex-1 text-xs text-[var(--color-brand-700)]">
          You have an unsaved draft from {describeDraftTime(draft.pending.savedAt)}.
        </p>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={draft.discard}>Discard</Button>
          <Button
            size="sm"
            onClick={() => { const data = draft.restore(); if (data !== null) onRestore(data) }}
            className="bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white"
          >
            Restore draft
          </Button>
        </div>
      </div>
    )
  }

  if (!online) {
    return (
      <div className="flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-warning-bg)] px-4 py-2" role="status">
        <CloudOff size={14} className="shrink-0 text-[var(--color-warning)]" />
        <p className="text-xs text-[var(--color-text-secondary)]">
          You are offline. Your changes stay on this device; save again when you are back online.
        </p>
      </div>
    )
  }

  if (draft.savedAt && wasOffline) {
    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[var(--radius-md)] border border-[var(--color-brand-100)] bg-[var(--color-brand-50)] px-4 py-2.5" role="status">
        <Wifi size={14} className="shrink-0 text-[var(--color-brand-500)]" />
        <p className="min-w-0 flex-1 text-xs text-[var(--color-brand-700)]">You are back online. This has not been sent yet.</p>
        {onSend && (
          <Button size="sm" onClick={() => { void onSend() }} className="bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white">Send now</Button>
        )}
      </div>
    )
  }

  if (draft.savedAt) {
    return (
      <p className="flex items-center gap-1.5 text-[11px] text-[var(--color-text-muted)]" role="status">
        <Save size={11} /> Draft saved on this device {describeDraftTime(draft.savedAt)}
      </p>
    )
  }

  return null
}
