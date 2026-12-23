import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { documentsService, type EditorConfig } from '@/services/documents'
import { documentTemplatesService } from '@/services/documentTemplates'
import { apiErrorMessage } from '@/lib/errors'
import { unwrapData } from '@/lib/utils'
import { loadDocsApi, markViewerDisabled } from '@/lib/onlyoffice'

export interface ViewerTarget { id: string; title: string; mode?: 'view' | 'edit'; template?: boolean }

export function DocumentViewer({ target, onClose }: { target: ViewerTarget | null; onClose: () => void }) {
  return (
    <Dialog open={!!target} onOpenChange={(open) => { if (!open) onClose() }}>
      {target && (
        <DialogContent
          className="bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-modal)] max-w-[96vw] w-[96vw] h-[92dvh] p-0 gap-0 flex flex-col [&>button]:hidden"
          onInteractOutside={(e) => e.preventDefault()}
        >
          <div className="flex items-center gap-2.5 px-4 py-2 border-b border-[var(--color-border)] shrink-0">
            <DialogTitle className="flex-1 truncate text-sm font-semibold font-[var(--font-heading)]">{target.title}</DialogTitle>
            <Button size="sm" variant="outline" onClick={onClose}><X size={14} />Close</Button>
          </div>
          <Editor key={`${target.id}-${target.mode ?? 'view'}`} target={target} onClose={onClose} />
        </DialogContent>
      )}
    </Dialog>
  )
}

function Editor({ target, onClose }: { target: ViewerTarget; onClose: () => void }) {
  const holder = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  const [loading, setLoading] = useState(true)

  useEffect(() => { closeRef.current = onClose }, [onClose])

  useEffect(() => {
    let cancelled = false
    let editor: { destroyEditor: () => void } | undefined

    async function open(mode: 'view' | 'edit'): Promise<void> {
      const res = target.template
        ? await documentTemplatesService.editorConfig(target.id)
        : await documentsService.editorConfig(target.id, mode)
      const { documentServerUrl, config, token } = unwrapData<EditorConfig>(res.data)
      const api = await loadDocsApi(documentServerUrl)
      if (cancelled || !holder.current) return
      // DocEditor replaces the element it is given, so hand it a child React does not own.
      const node = document.createElement('div')
      node.id = `onlyoffice-${target.id}`
      holder.current.replaceChildren(node)
      editor = new api.DocEditor(node.id, { ...config, token, width: '100%', height: '100%' })
      setLoading(false)
    }

    const wanted = target.mode ?? 'view'
    open(wanted)
      .catch((err) => {
        // A read-only or non-editable file can still be shown.
        if (wanted === 'edit' && err?.response?.status === 400) {
          toast.info(apiErrorMessage(err, 'This document is read only'))
          return open('view')
        }
        throw err
      })
      .catch((err) => {
        if (cancelled) return
        if (err?.response?.data?.message === 'Document viewer is not enabled') markViewerDisabled()
        toast.error(apiErrorMessage(err, 'The document could not be opened.'))
        closeRef.current()
      })

    return () => {
      cancelled = true
      editor?.destroyEditor()
    }
  }, [target.id, target.mode, target.template])

  return (
    <div className="relative flex-1 min-h-0">
      {loading && <p className="absolute inset-0 flex items-center justify-center text-xs text-[var(--color-text-muted)]">Opening document…</p>}
      <div ref={holder} className="h-full w-full" />
    </div>
  )
}
