import { useState } from 'react'
import { Pagination } from '@/components/shared/Pagination'

export default function PaginationDemo() {
  const [page, setPage] = useState(1)
  return (
    <div className="w-full">
      <Pagination page={page} pageSize={10} total={96} onPageChange={setPage} />
    </div>
  )
}
