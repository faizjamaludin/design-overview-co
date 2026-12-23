import { FileText, Receipt } from 'lucide-react'
import { CountBadge } from '@/components/shared/CountBadge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function TabsDemo() {
  return (
    <Tabs defaultValue="claims" className="w-full max-w-md overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)]">
      <TabsList className="border-b border-[var(--color-border)] px-4 pt-3">
        <TabsTrigger value="claims"><Receipt size={13} /> Claims <CountBadge count={3} /></TabsTrigger>
        <TabsTrigger value="documents"><FileText size={13} /> Documents</TabsTrigger>
      </TabsList>
      <TabsContent value="claims"><p className="p-4 text-sm">Claims for this project.</p></TabsContent>
      <TabsContent value="documents"><p className="p-4 text-sm">Documents for this project.</p></TabsContent>
    </Tabs>
  )
}
