import { useState } from 'react'
import { Eye, Filter, FolderOpen, MoreHorizontal, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { ConfirmDialog } from '@/components/shared/ConfirmDialog'
import { EmptyState } from '@/components/shared/EmptyState'
import { Pagination } from '@/components/shared/Pagination'
import { StatCard } from '@/components/shared/StatCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Card, PageHeader } from './parts'
import { projects } from './sample-data'

export default function ListLayout() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [deleting, setDeleting] = useState(false)

  const filtered = projects.filter(
    (p) => (status === 'all' || p.status === status) && `${p.name} ${p.client}`.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Projects"
        subtitle="Operations › Projects"
        actions={<Button size="sm" onClick={() => navigate('/projects/new')}><Plus size={14} /> New Project</Button>}
      />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col gap-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Total Projects" value={projects.length} />
          <StatCard label="Active Projects" value={1} />
          <StatCard label="Total Contract Value" value={formatCurrency(22450000)} />
          <StatCard label="Total Paid Out" value={formatCurrency(9100000)} />
        </div>

        <Card title="All Projects" subtitle={`${filtered.length} of ${projects.length} projects`} icon={FolderOpen} className="flex flex-col flex-1 min-h-max">
          {/* Filter bar: search takes a full row on phones, filters pair up */}
          <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:flex-wrap px-4 py-3 border-b border-[var(--color-border-subtle)]">
            <div className="relative col-span-2 sm:col-span-1 sm:flex-1 sm:min-w-48">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <Input aria-label="Search projects" placeholder="Search projects, clients..." className="pl-8 h-8 text-xs" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-full sm:w-36 h-8 text-xs" aria-label="Status"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="text-xs">All Statuses</SelectItem>
                {projects.map((p) => <SelectItem key={p.status} value={p.status} className="text-xs">{p.status}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button size="sm" variant="outline" className="h-8 text-xs"><Filter size={13} /> Filter</Button>
          </div>

          {filtered.length === 0 ? (
            <EmptyState icon={FolderOpen} title="No projects found" description="No projects match your filters." />
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project Name</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Contract Value</TableHead>
                    <TableHead className="w-40">Progress</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead className="w-10" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((p) => (
                    <TableRow key={p.id} onClick={() => navigate('/claims/CLM-001')}>
                      <TableCell>
                        <p className="font-medium text-xs leading-tight">{p.name}</p>
                        <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5 tracking-wide">{p.code}</p>
                      </TableCell>
                      <TableCell>{p.client}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(p.value)}</TableCell>
                      <TableCell>
                        <span className="text-[10px] text-[var(--color-text-muted)]">{p.progress}%</span>
                        <Progress value={p.progress} className="h-1.5" aria-label={`${p.name} progress`} />
                      </TableCell>
                      <TableCell><Badge variant={p.variant}>{p.status}</Badge></TableCell>
                      <TableCell>{formatDate(p.start)}</TableCell>
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button size="sm" variant="ghost" className="h-7 w-7 p-0" aria-label={`Actions for ${p.name}`}><MoreHorizontal size={14} /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="gap-2 text-xs"><Eye size={13} />View Details</DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-xs"><Pencil size={13} />Edit Project</DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-xs text-[var(--color-error)] focus:text-[var(--color-error)] focus:bg-[var(--color-error-bg)]" onClick={() => setDeleting(true)}>
                              <Trash2 size={13} />Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Pagination page={1} pageSize={10} total={filtered.length} onPageChange={() => {}} />
            </>
          )}
        </Card>
      </div>
      <ConfirmDialog
        open={deleting}
        title="Delete Project"
        description="This will permanently delete the project and all associated data. This action cannot be undone."
        confirmLabel="Delete Project"
        onConfirm={() => setDeleting(false)}
        onCancel={() => setDeleting(false)}
      />
    </div>
  )
}
