import { create } from 'zustand'

interface DocsApi {
  DocEditor: new (elementId: string, config: Record<string, unknown>) => { destroyEditor: () => void }
}

// Set once the server says the viewer is switched off, so every View action hides.
export const useViewerStore = create<{ disabled: boolean }>(() => ({ disabled: false }))
export const markViewerDisabled = () => useViewerStore.setState({ disabled: true })

export function canView(fileName: string | undefined): boolean {
  return /\.(pdf|docx?|xlsx?|pptx?|odt|ods|odp|csv|txt)$/i.test(fileName ?? '')
}

let loading: Promise<DocsApi> | null = null

export function loadDocsApi(documentServerUrl: string): Promise<DocsApi> {
  const ready = () => (window as unknown as { DocsAPI?: DocsApi }).DocsAPI
  const existing = ready()
  if (existing) return Promise.resolve(existing)
  loading ??= new Promise<DocsApi>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = `${documentServerUrl}web-apps/apps/api/documents/api.js`
    const fail = () => {
      loading = null
      script.remove()
      reject(new Error('The document editor could not be loaded.'))
    }
    script.onload = () => { const api = ready(); if (api) resolve(api); else fail() }
    script.onerror = fail
    document.head.appendChild(script)
  })
  return loading
}
