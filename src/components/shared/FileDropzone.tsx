import { useRef, useState } from 'react'
import { FileText, Upload } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FileDropzone({ file, accept, hint, label, onSelect }: {
  file: File | null
  accept: string
  hint: string
  label: string
  onSelect: (file: File) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={label}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); const dropped = e.dataTransfer.files[0]; if (dropped) onSelect(dropped) }}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inputRef.current?.click() } }}
      className={cn(
        'border-2 border-dashed rounded-[var(--radius-md)] p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors',
        dragging
          ? 'border-[var(--color-brand-500)] bg-[var(--color-brand-50)]'
          : 'border-[var(--color-border)] hover:border-[var(--color-brand-300)] hover:bg-[var(--color-brand-50)]',
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => { const picked = e.target.files?.[0]; if (picked) onSelect(picked); e.target.value = '' }}
      />
      {file ? <FileText size={20} className="text-[var(--color-brand-500)]" /> : <Upload size={20} className="text-[var(--color-brand-400)]" />}
      <div className="text-center">
        <p className="text-sm font-medium font-[var(--font-heading)] text-[var(--color-text-primary)] break-all">
          {file ? file.name : 'Drag & drop your file here'}
        </p>
        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
          {file ? `${(file.size / 1024).toFixed(1)} KB — click to replace` : hint}
        </p>
      </div>
    </div>
  )
}
