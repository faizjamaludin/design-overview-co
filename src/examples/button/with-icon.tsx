import { Download, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ButtonWithIcon() {
  return (
    <>
      <Button variant="outline">
        <Download size={14} /> Export
      </Button>
      <Button>
        <Plus size={14} /> New Claim
      </Button>
    </>
  )
}
