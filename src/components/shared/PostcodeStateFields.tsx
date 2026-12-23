import { useEffect, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import FormField from '@/components/shared/FormField'
import AutoFillBadge from '@/components/shared/AutoFillBadge'
import { lookupsService } from '@/services'
import { unwrapData } from '@/lib/utils'

interface Lookup { state?: string | null; states?: { name: string }[] }

let cachedStates: string[] = []

const NONE = '__none__'

export default function PostcodeStateFields({ postcode, state, onPostcode, onState }: {
  postcode: string
  state: string
  onPostcode: (v: string) => void
  onState: (v: string) => void
}) {
  const [states, setStates] = useState(cachedStates)
  // Only a postcode the user types fills the state, so a saved state is never overwritten on load.
  const typed = useRef(false)
  const [filled, setFilled] = useState<string | null>(null)

  useEffect(() => {
    const code = /^\d{5}$/.test(postcode) ? postcode : ''
    if (!code && states.length) return
    let active = true
    lookupsService.getMalaysiaStates(code || undefined)
      .then((r) => {
        if (!active) return
        const data = unwrapData<Lookup>(r.data)
        cachedStates = (data?.states ?? []).map((s) => s.name)
        setStates(cachedStates)
        if (typed.current) {
          setFilled(data?.state ?? null)
          if (data?.state) onState(data.state)
        }
      })
      .catch(() => {})
    return () => { active = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postcode])

  // A state saved before the list existed stays selectable.
  const options = state && !states.includes(state) ? [state, ...states] : states

  return (
    <div className="grid grid-cols-2 gap-3">
      <FormField label="Postcode">
        <Input inputMode="numeric" maxLength={10} value={postcode} placeholder="40000" className="h-8 text-xs"
          onChange={(e) => { typed.current = true; onPostcode(e.target.value.trim()) }} />
      </FormField>
      <FormField label="State">
        <Select value={state || NONE} onValueChange={(v) => onState(v === NONE ? '' : v)}>
          <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value={NONE} className="text-xs">Not set</SelectItem>
            {options.map((s) => <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>)}
          </SelectContent>
        </Select>
        {filled && state && <AutoFillBadge source="postcode" overridden={state !== filled} onReset={() => onState(filled)} className="mt-1.5" />}
      </FormField>
    </div>
  )
}
