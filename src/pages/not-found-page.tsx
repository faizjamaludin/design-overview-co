import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-32 text-center">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="text-sm text-[var(--color-text-muted)]">The page you’re looking for doesn’t exist or has moved.</p>
      <Button asChild>
        <Link to="/">Back to the docs</Link>
      </Button>
    </div>
  )
}
