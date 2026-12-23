import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Retention Terms</Button>
      </PopoverTrigger>
      <PopoverContent>
        <p className="text-sm font-medium">Retention</p>
        <p className="mt-1 text-xs text-[var(--color-text-muted)]">A percentage withheld from each claim and released at completion.</p>
      </PopoverContent>
    </Popover>
  )
}
