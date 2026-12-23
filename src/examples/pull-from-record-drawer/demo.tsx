import { useState } from 'react'
import PullFromRecordDrawer from '@/components/shared/PullFromRecordDrawer'
import { Button } from '@/components/ui/button'

const records = [
  { id: 'r1', title: 'Excavation', subtitle: 'BQ item 2.1', detail: 'RM 12,000', data: null },
  { id: 'r2', title: 'Concrete grade 30', subtitle: 'BQ item 3.4', detail: 'RM 48,500', data: null },
]

const search = async (q: string) => records.filter((r) => r.title.toLowerCase().includes(q.toLowerCase()))

export default function PullFromRecordDrawerDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Pull from BQ</Button>
      <PullFromRecordDrawer
        open={open}
        onOpenChange={setOpen}
        title="Pull from BQ"
        description="Choose the items to add."
        search={search}
        confirmLabel={(n) => `Add ${n} item${n === 1 ? '' : 's'}`}
        onPull={async () => {}}
      />
    </>
  )
}
