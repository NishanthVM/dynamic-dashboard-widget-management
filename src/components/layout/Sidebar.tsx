import {
  CircleUserRound,
  Folder,
  LayoutDashboard,
  ListChecks,
  Plus,
  Settings,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import { NavLink } from 'react-router'
import { useDashboardStore } from '../../store/dashboardStore'
import { useUiStore } from '../../store/uiStore'

interface SidebarProps {
  collapsed?: boolean
  /** Called when a link is followed, so the mobile drawer can close. */
  onNavigate?: () => void
}

const rowClass = 'flex h-10 w-full items-center gap-3 rounded-lg px-3 transition-colors focus-visible:outline-white'

export function Sidebar({ collapsed = false, onNavigate }: SidebarProps) {
  const categories = useDashboardStore((state) => state.categories)
  const openDialog = useUiStore((state) => state.openDialog)

  const renderLink = (to: string, label: string, Icon: LucideIcon) => (
    <NavLink
      key={to}
      to={to}
      end
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        `${rowClass} ${isActive ? 'bg-white/15 font-medium text-white' : 'text-slate-300 hover:bg-white/8 hover:text-white'}`
      }
    >
      <Icon size={18} className="shrink-0" aria-hidden />
      <span className={collapsed ? 'sr-only' : 'truncate'}>{label}</span>
    </NavLink>
  )

  return (
    <div className="flex h-full flex-col bg-navy-deep text-white">
      <div className="flex h-15 shrink-0 items-center gap-3 px-5">
        <ShieldCheck size={24} className="shrink-0" aria-hidden />
        {!collapsed && <span className="text-base font-semibold">CNAPP Console</span>}
      </div>
      <nav aria-label="Main" className="flex-1 space-y-1 overflow-x-hidden overflow-y-auto px-3 py-2">
        {renderLink('/', 'Dashboard', LayoutDashboard)}
        {renderLink('/assignments', 'Manage Categories', ListChecks)}
        <p className={`px-3 pt-5 pb-1 text-xs text-slate-400 ${collapsed ? 'sr-only' : ''}`}>Categories</p>
        {categories.map(({ id, name }) => renderLink(`/category/${id}`, name, Folder))}
        <button
          type="button"
          title={collapsed ? 'Add category' : undefined}
          onClick={() => {
            onNavigate?.()
            openDialog({ type: 'addCategory' })
          }}
          className={`${rowClass} text-slate-300 hover:bg-white/8 hover:text-white`}
        >
          <Plus size={18} className="shrink-0" aria-hidden />
          <span className={collapsed ? 'sr-only' : ''}>Add category</span>
        </button>
      </nav>
      <div className="space-y-1 border-t border-white/10 p-3">
        {renderLink('/settings', 'Settings', Settings)}
        <div className="flex h-11 items-center gap-3 px-3">
          <CircleUserRound size={18} className="shrink-0" aria-hidden />
          {!collapsed && (
            <p className="min-w-0 leading-tight">
              <span className="block truncate font-medium">Demo User</span>
              <span className="block truncate text-xs text-slate-400">Administrator</span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
