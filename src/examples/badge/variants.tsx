import { Badge } from '@/components/ui/badge'

export default function BadgeVariants() {
  return (
    <>
      <Badge>Default</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="info">Submitted</Badge>
      <Badge variant="success">Approved</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="destructive">Rejected</Badge>
      <Badge variant="outline">Outline</Badge>
    </>
  )
}
