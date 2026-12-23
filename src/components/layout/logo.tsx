import { HardHat } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '@/config/site'

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-accent-orange)] text-white">
        <HardHat size={18} />
      </span>
      <span className="font-[family-name:var(--font-heading)] text-sm font-bold text-[var(--color-text-primary)]">
        {siteConfig.name}
      </span>
    </Link>
  )
}
