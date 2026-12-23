import { Separator } from '@/components/ui/separator'

export default function SeparatorDemo() {
  return (
    <div className="w-64 text-sm">
      <p>Contract</p>
      <Separator className="my-3" />
      <div className="flex h-5 items-center gap-3">
        <span>Claims</span>
        <Separator orientation="vertical" />
        <span>Variations</span>
      </div>
    </div>
  )
}
