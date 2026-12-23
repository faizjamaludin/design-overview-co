import { HardHat } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { TooltipProvider } from '@/components/ui/tooltip'
import { useUIStore } from '@/stores/uiStore'
import { SidebarBody } from './Sidebar'

export function MobileNavDrawer() {
  const { mobileNavOpen, setMobileNavOpen } = useUIStore()

  return (
    <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
      <SheetContent
        side="left"
        className="md:hidden flex flex-col p-0 w-[280px] max-w-[85vw] bg-[var(--color-frame)] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
      >
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <SheetDescription className="sr-only">Main navigation menu</SheetDescription>
        <div className="flex items-center gap-2 px-4 h-12 shrink-0 border-b border-[var(--color-border)]">
          <div className="w-7 h-7 rounded-[var(--radius-sm)] bg-[var(--color-accent-orange)] flex items-center justify-center">
            <HardHat size={16} strokeWidth={2} className="text-white" />
          </div>
          <span className="text-[15px] font-semibold text-[var(--color-text-primary)] font-[var(--font-heading)]">ContractOS</span>
        </div>
        <TooltipProvider delayDuration={100}>
          <SidebarBody collapsed={false} onNavigate={() => setMobileNavOpen(false)} />
        </TooltipProvider>
      </SheetContent>
    </Sheet>
  )
}
