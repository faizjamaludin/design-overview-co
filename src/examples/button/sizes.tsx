import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ButtonSizes() {
  return (
    <>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add">
        <Plus size={14} />
      </Button>
    </>
  )
}
