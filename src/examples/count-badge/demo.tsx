import { CountBadge } from '@/components/shared/CountBadge'
import { Button } from '@/components/ui/button'

export default function CountBadgeDemo() {
  return (
    <>
      <Button size="sm">Open <CountBadge count={4} active /></Button>
      <Button size="sm" variant="outline">Closed <CountBadge count={12} /></Button>
    </>
  )
}
