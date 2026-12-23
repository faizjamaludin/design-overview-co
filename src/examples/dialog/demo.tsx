import { FolderPlus } from 'lucide-react'
import { useState } from 'react'
import FormField from '@/components/shared/FormField'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export default function DialogDemo() {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>New Folder</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <FolderPlus size={14} className="text-[var(--color-brand-500)]" />
          <DialogTitle>New Folder</DialogTitle>
        </DialogHeader>
        <DialogDescription className="sr-only">Name the new folder.</DialogDescription>
        <div className="p-4">
          <FormField label="Folder Name" required>
            <Input placeholder="e.g. Site Photos" />
          </FormField>
        </div>
        <DialogFooter>
          <Button size="sm" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button size="sm" onClick={() => setOpen(false)}>Create Folder</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
