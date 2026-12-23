import { Progress } from '@/components/ui/progress'

export default function ProgressDemo() {
  return (
    <div className="flex w-72 flex-col gap-4">
      {[20, 65, 100].map((value) => (
        <Progress key={value} value={value} aria-label={`${value}% complete`} />
      ))}
    </div>
  )
}
