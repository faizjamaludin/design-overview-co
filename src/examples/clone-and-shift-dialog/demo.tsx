import { useState } from 'react'
import CloneAndShiftDialog from '@/components/shared/CloneAndShiftDialog'
import { Button } from '@/components/ui/button'

export default function CloneAndShiftDialogDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Duplicate Submittal</Button>
      <CloneAndShiftDialog
        open={open}
        onOpenChange={setOpen}
        noun="submittal"
        sourceName="Sample shop drawing"
        dates={[
          { label: 'Due date', value: '2026-12-01' },
          { label: 'Review date', value: '2026-12-10' },
        ]}
        onConfirm={async () => {}}
      />
    </>
  )
}
