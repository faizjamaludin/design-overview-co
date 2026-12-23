import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import { router } from './router'

export function App() {
  return (
    <>
      <RouterProvider router={router} />
      {/* Same settings as the app */}
      <Toaster position="bottom-right" richColors closeButton />
    </>
  )
}
