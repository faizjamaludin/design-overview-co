import { FolderOpen } from 'lucide-react'
import { EmptyState } from '@/components/shared/EmptyState'

export default function EmptyStateDemo() {
  return (
    <EmptyState
      icon={FolderOpen}
      title="No documents yet"
      description="Upload your first document to get started."
      action={{ label: 'Upload Document', onClick: () => {} }}
    />
  )
}
