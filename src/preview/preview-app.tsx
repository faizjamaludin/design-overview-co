import { MemoryRouter, Outlet, Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import { MobileNavDrawer } from '@/components/layout/MobileNavDrawer'
import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'
import AppShellLayout from '@/examples/layout/app-shell'
import DashboardLayout from '@/examples/layout/dashboard'
import DetailLayout from '@/examples/layout/detail'
import FormLayout from '@/examples/layout/form'
import KanbanLayout from '@/examples/layout/kanban'
import ListLayout from '@/examples/layout/list'
import { layoutPaths, type LayoutSlug } from './layouts'

/** The markup of constructos-fe's AppLayout, without its data loading. */
function Shell() {
  return (
    <div className="h-dvh w-full bg-[var(--color-frame)]">
      <div className="flex flex-col h-full w-full overflow-hidden bg-[var(--color-frame)]">
        <Topbar />
        <MobileNavDrawer />
        <div className="flex flex-1 min-h-0">
          <Sidebar />
          <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
            <main className="flex-1 overflow-y-auto overscroll-contain bg-[var(--color-page)] pb-[env(safe-area-inset-bottom)]">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

/** A small app of its own, so the sidebar links work without leaving the preview. */
export function PreviewApp({ slug }: { slug: string }) {
  const start = layoutPaths[slug as LayoutSlug] ?? layoutPaths['app-shell']
  return (
    <MemoryRouter initialEntries={[start]}>
      <Routes>
        <Route element={<Shell />}>
          <Route path="/dashboard" element={<DashboardLayout />} />
          <Route path="/projects" element={<ListLayout />} />
          <Route path="/projects/new" element={<FormLayout />} />
          <Route path="/claims/:id" element={<DetailLayout />} />
          <Route path="/crm" element={<KanbanLayout />} />
          <Route path="*" element={<AppShellLayout />} />
        </Route>
      </Routes>
      <Toaster position="bottom-right" richColors closeButton />
    </MemoryRouter>
  )
}
