import { Info } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export function InfoTip({ text }: { text: string }) {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button type="button" aria-label={text} className="text-[var(--color-text-muted)] hover:text-[var(--color-brand-600)] transition-colors pointer-coarse:inline-flex pointer-coarse:h-10 pointer-coarse:w-10 pointer-coarse:-m-3.5 pointer-coarse:items-center pointer-coarse:justify-center">
            <Info size={13} />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs max-w-56">{text}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
