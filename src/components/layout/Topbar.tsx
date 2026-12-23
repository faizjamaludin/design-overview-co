import { Search, Menu, UserCircle, Settings, LogOut, HardHat } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/stores/authStore'
import { useUIStore } from '@/stores/uiStore'
import { NotificationBell } from '@/components/layout/NotificationBell'
import { initials } from '@/lib/utils'
import { absoluteUrl } from '@/lib/url'
import { CompanySwitcherItems } from '@/components/layout/CompanySwitcherItems'
import { InstallAppMenuItem } from '@/components/pwa/InstallAppMenuItem'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const routeTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/hr': 'HR Management',
  '/hr/employees': 'Employees',
  '/hr/attendance': 'Attendance',
  '/hr/payroll': 'Payroll',
  '/hr/leave': 'Leave Management',
  '/crm': 'CRM',
  '/projects': 'Projects',
  '/claims': 'Claims & Billing',
  '/fleet': 'Fleet Management',
  '/finance': 'Finance & Invoicing',
  '/compliance': 'Compliance & Certificates',
  '/bq': 'Bill of Quantities',
  '/inventory': 'Inventory',
  '/safety': 'Safety Management',
  '/subcontractors': 'Subcontractors',
  '/documents': 'Document Templates',
  '/documents/compliance': 'Compliance & Certificates',
  '/support': 'Support',
  '/market-rates': 'Market Rates',
  '/billing': 'Billing & Plans',
  '/settings': 'Settings',
  '/clients': 'Clients',
  '/suppliers': 'Suppliers',
  '/contacts': 'Contacts',
  '/profile': 'My Profile',
  '/admin': 'Super Admin',
}

export function Topbar() {
  const { user, clearAuth } = useAuthStore()
  const { setMobileNavOpen } = useUIStore()
  const location = useLocation()
  const navigate = useNavigate()

  const title = routeTitles[location.pathname] ?? routeTitles[`/${location.pathname.split('/')[1]}`] ?? 'ContractOS'

  return (
    <header className="min-h-12 pt-[env(safe-area-inset-top)] bg-[var(--color-frame)] border-b border-[var(--color-border)] flex items-center gap-2 sm:gap-3 px-3 md:px-4 shrink-0">
      <Button
        variant="ghost"
        size="icon"
        className="h-10 w-10 -ml-2 md:hidden shrink-0"
        onClick={() => setMobileNavOpen(true)}
        aria-label="Open navigation"
      >
        <Menu size={20} />
      </Button>

      <div className="flex items-center gap-2 shrink-0">
        <div className="w-7 h-7 rounded-[var(--radius-sm)] bg-[var(--color-accent-orange)] flex items-center justify-center">
          <HardHat size={16} strokeWidth={2} className="text-white" />
        </div>
        <span className="text-[15px] font-semibold text-[var(--color-text-primary)] font-[var(--font-heading)] hidden sm:block">
          ContractOS
        </span>
      </div>

      <span className="hidden md:block text-[var(--color-border)]">/</span>
      <h1 className="hidden md:block text-sm font-medium text-[var(--color-text-secondary)] font-[var(--font-body)] truncate min-w-0">
        {title}
      </h1>

      <div className="flex-1" />

      {/* Search */}
      <div className="relative hidden sm:block w-40 md:w-64">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none"
        />
        <Input
          placeholder="Search…"
          className="pl-9 h-9 text-[13px] bg-[var(--color-surface)]"
        />
      </div>

      {/* Notifications */}
      <NotificationBell />

      {/* User menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center justify-center gap-2 rounded-[var(--radius-sm)] px-2 py-1 pointer-coarse:min-h-10 pointer-coarse:min-w-10 hover:bg-[var(--color-nav-on)] transition-colors">
            <Avatar className="w-7 h-7">
              <AvatarImage src={absoluteUrl(user?.avatarUrl)} />
              <AvatarFallback className="text-[10px]">{initials(user?.name ?? 'U')}</AvatarFallback>
            </Avatar>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-medium text-[var(--color-text-primary)] leading-none font-[var(--font-heading)]">
                {user?.name ?? 'User'}
              </p>
              <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">{user?.role ?? 'Member'}</p>
            </div>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuLabel className="font-normal pb-2">
            <p className="text-xs font-semibold text-[var(--color-text-primary)] font-[var(--font-heading)]">{user?.name ?? 'User'}</p>
            <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5 truncate">{user?.email ?? ''}</p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => navigate('/profile')} className="text-xs gap-2 cursor-pointer">
            <UserCircle size={13} className="text-[var(--color-text-muted)]" />
            My Profile
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => navigate('/settings/company')} className="text-xs gap-2 cursor-pointer">
            <Settings size={13} className="text-[var(--color-text-muted)]" />
            Company Settings
          </DropdownMenuItem>
          <CompanySwitcherItems />
          <InstallAppMenuItem />
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="text-xs gap-2 cursor-pointer text-[var(--color-error)] focus:text-[var(--color-error)]"
            onClick={() => clearAuth()}
          >
            <LogOut size={13} />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
