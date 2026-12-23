import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

// Sample rows, for this preview only
const rows = [
  { id: 'CLM-001', project: 'Sample Tower A', amount: 'RM 120,000.00', status: 'Approved', variant: 'success' },
  { id: 'CLM-002', project: 'Sample Warehouse', amount: 'RM 48,500.00', status: 'Pending', variant: 'warning' },
  { id: 'CLM-003', project: 'Sample School Block', amount: 'RM 9,200.00', status: 'Draft', variant: 'secondary' },
] as const

export default function TableDemo() {
  return (
    <div className="w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)]">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Claim</TableHead>
            <TableHead>Project</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="tracking-wide">{row.id}</TableCell>
              <TableCell>{row.project}</TableCell>
              <TableCell>{row.amount}</TableCell>
              <TableCell>
                <Badge variant={row.variant}>{row.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
