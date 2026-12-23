import { Label } from '@/components/ui/label'

export function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <Label className="text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 block">
        {label}
        {required && (
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-error)] align-middle ml-1 mb-0.5" />
        )}
      </Label>
      {children}
    </div>
  )
}
