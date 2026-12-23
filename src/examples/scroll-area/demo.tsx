import { ScrollArea } from '@/components/ui/scroll-area'

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-40 w-64 rounded-[var(--radius-md)] border border-[var(--color-border)]">
      <div className="p-3 text-xs">
        {Array.from({ length: 20 }, (_, i) => (
          <p key={i} className="border-b border-[var(--color-border-subtle)] py-2">Sample item {i + 1}</p>
        ))}
      </div>
    </ScrollArea>
  )
}
