import { useState } from 'react'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { Button } from '@/components/ui/button'

export default function ConfirmDialogDemo() {
  const [kind, setKind] = useState<'delete' | 'submit' | null>(null)
  const destructive = kind === 'delete'

  return (
    <>
      <Button variant="destructive" onClick={() => setKind('delete')}>
        Delete Claim
      </Button>
      <Button variant="outline" onClick={() => setKind('submit')}>
        Submit Claim
      </Button>
      <ConfirmDialog
        open={kind !== null}
        onOpenChange={() => setKind(null)}
        title={destructive ? 'Delete Claim' : 'Submit Claim'}
        description={destructive ? 'This will permanently delete the claim. This action cannot be undone.' : 'Send this claim for approval?'}
        confirmLabel={destructive ? 'Delete Claim' : 'Submit'}
        destructive={destructive}
        onConfirm={() => setKind(null)}
      />
    </>
  )
}
