import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutGrid,
  Briefcase,
  FolderOpen,
  FileText,
  Truck,
  DollarSign,
  ShieldAlert,
  Building2,
  BookOpen,
  Headphones,
  BarChart3,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Construction,
  ClipboardList,
  Boxes,
  Store,
  BookUser,
  type LucideIcon,
  FileCheck,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUIStore } from '@/stores/uiStore'
import { useAuthStore } from '@/stores/authStore'
import { useNotificationsStore } from '@/stores/notificationsStore'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Separator } from '@/components/ui/separator'

interface NavItem {
  to: string
  icon: LucideIcon
  label: string
  badge?: number
}

interface NavGroup {
  label: string
  items: NavItem[]
}

const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { to: '/dashboard', icon: LayoutGrid, label: 'Dashboard' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { to: '/crm', icon: Briefcase, label: 'CRM' },
      { to: '/projects', icon: FolderOpen, label: 'Projects' },
      { to: '/bq', icon: ClipboardList, label: 'Bill of Quantities' },
    ],
  },
  {
    label: 'Finance',
    items: [
      { to: '/claims', icon: FileText, label: 'Claims & Billing' },
      { to: '/finance', icon: DollarSign, label: 'Finance' },
      { to: '/fleet', icon: Truck, label: 'Fleet' },
      { to: '/inventory', icon: Boxes, label: 'Inventory' },
    ],
  },
  {
    label: 'Compliance',
    items: [
      { to: '/safety', icon: ShieldAlert, label: 'Safety' },
      { to: '/compliance', icon: FileCheck, label: 'Certificates' },
      { to: '/clients', icon: Building2, label: 'Clients' },
      { to: '/suppliers', icon: Store, label: 'Suppliers' },
      { to: '/subcontractors', icon: Construction, label: 'Subcontractors' },
      { to: '/contacts', icon: BookUser, label: 'Contacts' },
    ],
  },
  {
    label: 'Resources',
    items: [
      { to: '/documents', icon: BookOpen, label: 'Documents' },
      { to: '/market-rates', icon: BarChart3, label: 'Market Rates' },
    ],
  },
  {
    label: 'System',
    items: [
      { to: '/support', icon: Headphones, label: 'Support' },
      { to: '/billing', icon: CreditCard, label: 'Billing & Plans' },
      { to: '/settings', icon: Settings, label: 'Settings' },
    ],
  },
]

interface SidebarLinkProps {
  to: string
  icon: LucideIcon
  label: string
  collapsed: boolean
  badge?: number
  onNavigate?: () => void
}

function SidebarLink({ to, icon: Icon, label, collapsed, badge, onNavigate }: SidebarLinkProps) {
  const location = useLocation()
  const isActive =
    to === '/dashboard'
      ? location.pathname === '/dashboard' || location.pathname === '/'
      : location.pathname.startsWith(to)

  const linkContent = (
    <NavLink
      to={to}
      onClick={onNavigate}
      className={cn(
        'relative flex items-center gap-2.5 px-2.5 h-10 md:h-9 rounded-[var(--radius-sm)] text-sm transition-colors duration-150 font-[var(--font-body)]',
        isActive
          ? 'bg-[var(--color-nav-on)] text-[var(--color-brand-600)] font-medium'
          : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-neutral-bg)]',
        collapsed && 'justify-center px-0',
      )}
    >
      <Icon
        size={16}
        strokeWidth={1.8}
        className={cn('shrink-0', isActive ? 'text-[var(--color-brand-600)]' : 'text-[var(--color-text-muted)]')}
      />
      {!collapsed && (
        <>
          <span className="truncate">{label}</span>
          {badge != null && badge > 0 && (
            <span className="ml-auto text-[11px] font-semibold px-2 rounded-full bg-[var(--color-brand-50)] text-[var(--color-brand-600)]">
              {badge}
            </span>
          )}
        </>
      )}
      {collapsed && badge != null && badge > 0 && (
        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[var(--color-brand-600)]" />
      )}
    </NavLink>
  )

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
        <TooltipContent side="right" className="text-xs">{label}</TooltipContent>
      </Tooltip>
    )
  }

  return linkContent
}

interface SidebarBodyProps {
  collapsed: boolean
  onToggle?: () => void
  onNavigate?: () => void
}

export function SidebarBody({ collapsed: sidebarCollapsed, onToggle, onNavigate }: SidebarBodyProps) {
  const { user } = useAuthStore()
  const { pendingLeaveCount } = useNotificationsStore()

  function getBadge(to: string): number {
    if (to === '/hr') return pendingLeaveCount
    return 0
  }

  return (
    <>
        {onToggle && (
          <button
            onClick={onToggle}
            style={{ top: 18, right: 0, transform: 'translateX(50%)' }}
            className="absolute z-20 w-[22px] h-[22px] rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] flex items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-brand-600)] hover:bg-[var(--color-nav-on)] transition-colors"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <ChevronRight size={12} strokeWidth={2} /> : <ChevronLeft size={12} strokeWidth={2} />}
          </button>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          {navGroups.map((group, idx) => (
            <div key={group.label} className={idx > 0 ? 'mt-3' : ''}>
              {!sidebarCollapsed ? (
                <p className="text-[11px] uppercase tracking-[0.06em] font-semibold text-[var(--color-text-faint)] px-2.5 pt-2.5 pb-1.5 font-[var(--font-body)]">
                  {group.label}
                </p>
              ) : (
                idx > 0 && <Separator className="mb-3 mx-1" />
              )}
              <div className="space-y-[2px]">
                {group.items.map((item) => (
                  <SidebarLink
                    key={item.to}
                    {...item}
                    collapsed={sidebarCollapsed}
                    badge={getBadge(item.to)}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            </div>
          ))}
          {user?.role === 'SuperAdmin' && (
            <div className="mt-3">
              {!sidebarCollapsed ? (
                <p className="text-[11px] uppercase tracking-[0.06em] font-semibold text-[var(--color-text-faint)] px-2.5 pt-2.5 pb-1.5 font-[var(--font-body)]">
                  Admin
                </p>
              ) : (
                <Separator className="mb-3 mx-1" />
              )}
              <div className="space-y-[2px]">
                <SidebarLink to="/admin" icon={ShieldCheck} label="Super Admin" collapsed={sidebarCollapsed} onNavigate={onNavigate} />
              </div>
            </div>
          )}
        </nav>

    </>
  )
}

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore()

  return (
    <TooltipProvider delayDuration={100}>
      <aside
        style={{ width: sidebarCollapsed ? 72 : 'var(--sidebar-width)', transition: 'width 0.2s ease' }}
        className="relative hidden md:flex flex-col h-full bg-[var(--color-surface-overlay)] border-r border-[var(--color-border)] shrink-0 overflow-visible"
      >
        <SidebarBody collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      </aside>
    </TooltipProvider>
  )
}
