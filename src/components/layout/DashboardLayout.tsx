import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Outlet } from 'react-router'
import { Dialog } from '../ui/Dialog'
import { Toast } from '../ui/Toast'
import { DialogHost } from './DialogHost'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const CollapseIcon = collapsed ? ChevronRight : ChevronLeft

  return (
    <div className="flex min-h-dvh">
      <aside
        className={`sticky top-0 z-40 hidden h-dvh shrink-0 transition-[width] lg:block ${collapsed ? 'w-17' : 'w-60'}`}
      >
        <Sidebar collapsed={collapsed} />
        <button
          type="button"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
          onClick={() => setCollapsed(!collapsed)}
          className="absolute top-16 -right-3 inline-flex size-6 items-center justify-center rounded-full bg-[#303744] text-white ring-2 ring-canvas"
        >
          <CollapseIcon size={14} aria-hidden />
        </button>
      </aside>
      {menuOpen && (
        <Dialog title="Navigation" placement="left" bare onClose={closeMenu}>
          <Sidebar onNavigate={closeMenu} />
        </Dialog>
      )}
      <div className="min-w-0 flex-1">
        <Header onOpenMenu={() => setMenuOpen(true)} />
        <main className="px-4 py-6 lg:px-10 lg:py-8">
          <Outlet />
        </main>
      </div>
      <DialogHost />
      <Toast />
    </div>
  )
}
