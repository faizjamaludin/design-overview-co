export function SkeletonBlock() {
  return (
    <div className="animate-pulse p-4 space-y-3">
      <div className="h-3 w-48 rounded bg-[var(--color-border)]" />
      <div className="h-3 w-32 rounded bg-[var(--color-border)]" />
      <div className="h-3 w-56 rounded bg-[var(--color-border)]" />
    </div>
  )
}
