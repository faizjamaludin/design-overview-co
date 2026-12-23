import type { ReactNode } from 'react'

interface FormFieldProps {
  label: string
  required?: boolean
  children: ReactNode
  className?: string
  action?: ReactNode
  error?: string
  hint?: ReactNode
}

function ErrorText({ error }: { error?: string }) {
  if (!error) return null
  return <p className="text-xs text-[var(--color-error)] mt-1" role="alert">{error}</p>
}

export default function FormField({ label, required, children, className, action, error, hint }: FormFieldProps) {
  if (action) {
    return (
      <div className={className}>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-medium text-[var(--color-text-secondary)]">
            {label}
            {hint && <span className="inline-flex align-middle ml-1.5">{hint}</span>}
            {required && <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-error)] align-middle ml-1 mb-0.5" />}
          </span>
          {action}
        </div>
        {children}
        <ErrorText error={error} />
      </div>
    )
  }

  return (
    <div className={className}>
      <label className="text-xs font-medium text-[var(--color-text-secondary)] mb-1.5 grid grid-cols-[max-content_1fr] items-center">
        <span>
          {label}
          {required && <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-error)] align-middle ml-1 mb-0.5" />}
        </span>
        <div className="col-span-2 row-start-2 mt-1.5">
          {children}
        </div>
        {/* After the control in the DOM so the input, not the tip button, is the label's target. */}
        {hint && <span className="col-start-2 row-start-1 inline-flex ml-1.5">{hint}</span>}
      </label>
      <ErrorText error={error} />
    </div>
  )
}
