// Sample stand-in for the layout previews. Not the ConstructOS code.
import { Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function NotificationBell() {
  return (
    <Button variant="ghost" size="icon" aria-label="Notifications">
      <Bell size={16} />
    </Button>
  )
}
