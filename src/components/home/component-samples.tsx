import { Plus, Search } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Switch } from '@/components/ui/switch'

const tile = 'rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-4'

/** A decorative sheet of real components for the Components card. Not interactive. */
export function ComponentSamples() {
  return (
    <div aria-hidden inert className="mt-auto grid gap-3 pt-8 sm:grid-cols-2">
      <div className={`${tile} space-y-3`}>
        <div className="relative">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <Input className="pl-8" placeholder="Search projects" tabIndex={-1} />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" tabIndex={-1}><Plus size={14} /> Add</Button>
          <Button size="sm" variant="outline" tabIndex={-1}>Export</Button>
          <Button size="sm" variant="ghost" tabIndex={-1}>Reset</Button>
        </div>
      </div>

      <div className={`${tile} space-y-3`}>
        <span className="flex items-center gap-2 text-sm">
          <Checkbox checked tabIndex={-1} /> Include variations
        </span>
        <span className="flex items-center justify-between gap-2 text-sm">
          Browser alerts <Switch checked tabIndex={-1} />
        </span>
        <div className="flex items-center gap-2">
          <Badge>New</Badge>
          <Progress value={64} className="flex-1" aria-label="Progress" />
        </div>
      </div>
    </div>
  )
}
