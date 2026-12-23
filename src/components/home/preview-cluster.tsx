import { Bell, CheckCircle2, CloudOff, FileText, FolderOpen, Search, Sparkles, TrendingUp } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Switch } from '@/components/ui/switch'

const glass =
  'border border-[var(--color-border)] bg-[color-mix(in_oklab,var(--color-surface-raised)_80%,transparent)] backdrop-blur-xl shadow-[var(--shadow-modal)]'
const panel = 'rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-4'

function Floater({ className, y, dur, delay, children }: { className: string; y: number; dur: number; delay: number; children: ReactNode }) {
  return (
    <div className={`absolute hidden lg:block ${className}`}>
      <div className="home-float" style={{ '--float-y': `${y}px`, '--float-dur': `${dur}s`, animationDelay: `${delay}s` } as CSSProperties}>
        {children}
      </div>
    </div>
  )
}

/** A decorative mock of the UI built from real ConstructOS components, with made-up figures. Not interactive. */
export function PreviewCluster() {
  return (
    <div aria-hidden inert className="relative mx-auto mb-16 mt-16 max-w-4xl px-2 sm:mt-20">
      <div className={`${glass} mx-auto rounded-[var(--radius-2xl)] p-4 text-left [transform:perspective(1400px)_rotateX(6deg)] sm:p-6`}>
        <div className="mb-5 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent-orange)] text-white">
            <FolderOpen size={14} />
          </span>
          <div className="ml-1 flex h-7 flex-1 items-center gap-2 rounded-full bg-[var(--color-surface-overlay)] px-3 text-xs text-[var(--color-text-muted)]">
            <Search size={12} /> Search projects, claims…
          </div>
          <Bell size={14} className="text-[var(--color-text-muted)]" />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className={`${panel} sm:col-span-2`}>
            <p className="font-[family-name:var(--font-heading)] text-sm font-semibold">Sample Tower A</p>
            <p className="text-xs text-[var(--color-text-muted)]">PRJ-2026-0001 · 62% complete</p>
            <Progress value={62} className="mt-4" aria-label="Project progress" />
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge variant="info">Active</Badge>
              <Badge variant="warning">Claim pending</Badge>
              <Badge variant="success">Permit valid</Badge>
              <span className="ml-auto flex -space-x-2">
                {['AR', 'KS', 'TW'].map((name) => (
                  <Avatar key={name} className="h-6 w-6 border-2 border-[var(--color-surface-raised)]">
                    <AvatarFallback className="text-[10px]">{name}</AvatarFallback>
                  </Avatar>
                ))}
              </span>
            </div>
          </div>

          <div className={panel}>
            <p className="font-[family-name:var(--font-heading)] text-sm font-semibold">Retention</p>
            <p className="text-xs text-[var(--color-text-muted)]">Held at 5%</p>
            <div className="mt-4 flex items-center justify-between">
              <Switch checked tabIndex={-1} />
              <div className="flex gap-1.5">
                <Button size="sm" variant="outline" tabIndex={-1}>Cancel</Button>
                <Button size="sm" tabIndex={-1}>Save</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Floater className="-left-20 -top-5" y={-6} dur={7} delay={-2}>
        <div className="flex items-center gap-2 rounded-full bg-[var(--color-brand-600)] py-1.5 pl-2 pr-3.5 text-xs font-medium text-white shadow-[var(--shadow-modal)]">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20"><FileText size={12} /></span>
          New variation order
        </div>
      </Floater>

      <Floater className="-left-28 top-28" y={-10} dur={6} delay={0}>
        <div className={`${glass} flex items-center gap-2 rounded-full py-2 pl-2 pr-4 text-xs font-medium`}>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-success-bg)] text-[var(--color-success)]"><CheckCircle2 size={14} /></span>
          Claim certified
        </div>
      </Floater>

      <Floater className="-right-24 -top-10" y={-12} dur={6.5} delay={-3}>
        <div className={`${glass} flex items-center gap-2 rounded-[var(--radius-lg)] px-3 py-2 text-xs`}>
          <span className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-brand-50)] text-[var(--color-brand-600)]"><TrendingUp size={14} /></span>
          <span>
            <span className="block font-semibold">RM 1.24M</span>
            <span className="block text-[var(--color-text-muted)]">claimed this month</span>
          </span>
        </div>
      </Floater>

      <Floater className="-bottom-12 -right-6" y={-9} dur={7.5} delay={-1}>
        <div className={`${glass} w-52 rounded-[var(--radius-lg)] p-3 text-xs`}>
          <p className="flex items-center gap-1.5 font-semibold"><CloudOff size={12} className="text-[var(--color-warning)]" /> You are offline</p>
          <p className="mt-1 text-[var(--color-text-muted)]">The site diary is saved on this device.</p>
        </div>
      </Floater>

      <Floater className="-bottom-12 left-10" y={-7} dur={8} delay={-5}>
        <div className={`${glass} flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--color-brand-700)]`}>
          <Sparkles size={12} /> Auto-filled from project terms
        </div>
      </Floater>
    </div>
  )
}
