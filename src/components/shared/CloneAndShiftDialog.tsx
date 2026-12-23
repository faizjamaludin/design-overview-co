import { useState, type ReactNode } from 'react'
import { ArrowRight, CopyPlus } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import FormField from './FormField'
import DateOffsetChips from './DateOffsetChips'
import { copyName, daysBetween, shiftIsoDate } from './cloneShift'

export interface CloneDate {
  label: string
  /** The record's current date, or empty when it has none. */
  value?: string
}

interface CloneAndShiftDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** What is being duplicated, for the heading, e.g. "submittal". */
  noun: string
  sourceName: string
  /** The record's dates. The first one with a value is the one the user moves; the others move by the same number of days. */
  dates: CloneDate[]
  /** Called with the new name and the number of days to move every date by. Throw to keep the dialog open. */
  onConfirm: (result: { name: string; shiftDays: number }) => Promise<void>
  /** False for records that have no name of their own. */
  named?: boolean
  /** The date offered first, when it is not the record's own. */
  startDate?: string
  /** Extra choices for this kind of record, shown under the dates. */
  children?: ReactNode
}

function Body({ noun, sourceName, dates, onConfirm, onClose, children, named = true, startDate }: Omit<CloneAndShiftDialogProps, 'open' | 'onOpenChange'> & { onClose: () => void }) {
  const dated = dates.filter((d) => d.value && daysBetween(d.value, d.value) !== null)
  const anchor = dated[0]?.value?.slice(0, 10) ?? ''
  const [name, setName] = useState(copyName(sourceName))
  const [newAnchor, setNewAnchor] = useState(anchor && (startDate ?? anchor))
  const [saving, setSaving] = useState(false)

  const shiftDays = anchor && newAnchor ? (daysBetween(anchor, newAnchor) ?? 0) : 0
  const canSave = (!named || name.trim().length > 0) && !saving && (!anchor || newAnchor !== '')

  async function submit() {
    setSaving(true)
    try {
      await onConfirm({ name: name.trim(), shiftDays })
      onClose()
    } catch {
      // the caller shows the error and the dialog stays open
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--color-border)]">
        <div className="w-7 h-7 rounded-[var(--radius-sm)] bg-[var(--color-brand-50)] flex items-center justify-center">
          <CopyPlus size={14} className="text-[var(--color-brand-500)]" />
        </div>
        <DialogTitle className="text-sm font-semibold font-[var(--font-heading)]">Duplicate {noun}</DialogTitle>
      </div>
      <DialogDescription className="sr-only">Create a copy of {sourceName} with its dates moved.</DialogDescription>
      <div className="p-4 space-y-4 max-h-[70dvh] overflow-y-auto">
        {named && (
          <FormField label="Name" required>
            <Input value={name} onChange={(e) => setName(e.target.value)} className="h-8 text-xs" />
          </FormField>
        )}
        {anchor && (
          <>
            <FormField label={`New ${dated[0].label.toLowerCase()}`} required>
              <Input type="date" value={newAnchor} onChange={(e) => setNewAnchor(e.target.value)} className="h-8 text-xs" />
              <DateOffsetChips base={newAnchor} onPick={setNewAnchor} className="mt-2" />
            </FormField>
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] overflow-hidden">
              <p className="px-3 py-2 text-[11px] text-[var(--color-text-muted)] bg-[var(--color-surface-overlay)] border-b border-[var(--color-border)]">
                {shiftDays === 0 ? 'Dates stay the same.' : `Every date moves ${shiftDays > 0 ? 'forward' : 'back'} ${Math.abs(shiftDays)} day${Math.abs(shiftDays) === 1 ? '' : 's'}.`}
              </p>
              {dated.map((d) => (
                <div key={d.label} className="flex items-center gap-2 px-3 py-2 text-xs border-b border-[var(--color-border-subtle)] last:border-0">
                  <span className="w-24 shrink-0 text-[var(--color-text-muted)]">{d.label}</span>
                  <span className="text-[var(--color-text-secondary)]">{d.value!.slice(0, 10)}</span>
                  <ArrowRight size={11} className="shrink-0 text-[var(--color-text-muted)]" />
                  <span className="font-medium text-[var(--color-text-primary)]">{shiftIsoDate(d.value!, shiftDays)}</span>
                </div>
              ))}
            </div>
          </>
        )}
        {!anchor && <p className="text-xs text-[var(--color-text-muted)]">This {noun} has no dates, so the copy has none either.</p>}
        {children}
      </div>
      <div className="flex justify-end gap-2 px-4 py-3 border-t border-[var(--color-border)]">
        <Button size="sm" variant="outline" onClick={onClose} disabled={saving}>Cancel</Button>
        <Button size="sm" disabled={!canSave} onClick={submit} className="bg-[var(--color-brand-600)] hover:bg-[var(--color-brand-700)] text-white">
          {saving ? 'Duplicating…' : 'Duplicate'}
        </Button>
      </div>
    </>
  )
}

export default function CloneAndShiftDialog({ open, onOpenChange, ...rest }: CloneAndShiftDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[var(--color-surface-raised)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-modal)] max-w-md p-0">
        <Body {...rest} onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}
