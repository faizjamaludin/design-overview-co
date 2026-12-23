import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface SpotlightCardProps {
  to: string
  className?: string
  children: React.ReactNode
}

/** A glass card with a soft glow that follows the cursor. */
export function SpotlightCard({ to, className, children }: SpotlightCardProps) {
  const ref = useRef<HTMLAnchorElement>(null)

  const move = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const box = ref.current?.getBoundingClientRect()
    if (!box) return
    ref.current?.style.setProperty('--x', `${event.clientX - box.left}px`)
    ref.current?.style.setProperty('--y', `${event.clientY - box.top}px`)
  }

  return (
    <Link
      ref={ref}
      to={to}
      onPointerMove={move}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[color-mix(in_oklab,var(--color-surface-raised)_80%,transparent)] p-6 shadow-[var(--shadow-card)] backdrop-blur-md transition-[border-color,box-shadow] duration-300',
        'hover:border-[var(--color-brand-400)] hover:shadow-[var(--shadow-elevated)]',
        className
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--x, 50%) var(--y, 50%), color-mix(in oklab, var(--color-brand-400) 22%, transparent), transparent 65%)',
        }}
      />
      <div className="relative flex flex-1 flex-col">{children}</div>
    </Link>
  )
}
