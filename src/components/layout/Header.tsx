import { Bell, ChevronRight, CircleUserRound, Menu } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router'
import { useDashboardStore } from '../../store/dashboardStore'
import { IconButton } from '../ui/IconButton'
import { Popover } from '../ui/Popover'
import { WidgetSearch } from '../widgets/WidgetSearch'

const pageNames: Record<string, string> = {
  '/assignments': 'Manage Categories',
  '/settings': 'Settings',
}

export function Header({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { pathname } = useLocation()
  const { categoryId } = useParams()
  const categoryName = useDashboardStore(
    (state) => state.categories.find(({ id }) => id === categoryId)?.name,
  )

  return (
    <header className="sticky top-0 z-30 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 bg-white px-4 py-2 shadow-sm lg:grid-cols-[1fr_minmax(16rem,32rem)_1fr] lg:px-10">
      <div className="flex min-w-0 items-center gap-1">
        <IconButton icon={Menu} label="Open navigation" className="-ml-2 lg:hidden" onClick={onOpenMenu} />
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex items-center gap-2 text-xs">
            <li>
              <Link to="/" className="text-muted hover:text-ink">
                Home
              </Link>
            </li>
            <ChevronRight size={14} className="shrink-0 text-muted" role="presentation" />
            <li aria-current="page" className="truncate font-semibold text-navy-deep">
              {categoryName ?? pageNames[pathname] ?? 'Dashboard V2'}
            </li>
          </ol>
        </nav>
      </div>
      <div className="order-last col-span-2 lg:order-none lg:col-span-1">
        <WidgetSearch />
      </div>
      <div className="flex items-center justify-end gap-2">
        <Popover icon={Bell} label="Notifications">
          <p className="p-3 text-center text-muted">No new notifications</p>
        </Popover>
        <span className="flex items-center gap-2 text-muted">
          <CircleUserRound size={20} aria-hidden />
          <span className="hidden text-xs sm:inline">Demo User</span>
        </span>
      </div>
    </header>
  )
}
