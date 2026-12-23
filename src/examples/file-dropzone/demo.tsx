import { useState } from 'react'
import { FileDropzone } from '@/components/shared/FileDropzone'

export default function FileDropzoneDemo() {
  const [file, setFile] = useState<File | null>(null)
  return (
    <div className="w-full max-w-sm">
      <FileDropzone file={file} accept=".pdf,.xlsx" hint="PDF or XLSX" label="Upload BQ file" onSelect={setFile} />
    </div>
  )
}
