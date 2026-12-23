import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/globals.css'

const root = createRoot(document.getElementById('root')!)
const preview = window.location.pathname.match(/^\/preview\/layout\/([\w-]+)/)

// Layout previews run as their own app with their own router, so each side loads only what it needs
async function start() {
  if (preview) {
    const { PreviewApp } = await import('@/preview/preview-app')
    root.render(<StrictMode><PreviewApp slug={preview[1]} /></StrictMode>)
  } else {
    const { App } = await import('@/app/app')
    root.render(<StrictMode><App /></StrictMode>)
  }
}

void start()
