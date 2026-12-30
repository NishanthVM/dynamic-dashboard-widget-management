import { ChevronDown, Clock, EllipsisVertical, FolderPlus, ListChecks, Plus, RefreshCw } from 'lucide-react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { DashboardSection } from '../components/dashboard/DashboardSection'
import { Button } from '../components/ui/Button'
import { IconButton } from '../components/ui/IconButton'
import { Popover, PopoverItem } from '../components/ui/Popover'
import { useDashboardStore } from '../store/dashboardStore'
import { useUiStore } from '../store/uiStore'

const timeRanges = ['Last 24 hours', 'Last 2 days', 'Last 7 days', 'Last 30 days']
const toolClass = 'size-10 border-2 border-line bg-white hover:border-muted/50'

/** All categories, or a single one on /category/:categoryId. */
export function DashboardPage() {
  const { categoryId } = useParams()
  const categories = useDashboardStore((state) => state.categories)
  const timeRange = useDashboardStore((state) => state.timeRange)
  const setTimeRange = useDashboardStore((state) => state.setTimeRange)
  const openDialog = useUiStore((state) => state.openDialog)
  const showToast = useUiStore((state) => state.showToast)
  const navigate = useNavigate()

  const visible = categoryId ? categories.filter(({ id }) => id === categoryId) : categories
  if (categoryId && visible.length === 0) return <Navigate to="/" replace />

  const addCategory = () => openDialog({ type: 'addCategory' })
  const refresh = async () => {
    await useDashboardStore.persist.rehydrate()
    showToast('Dashboard refreshed')
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h1 className="text-lg font-semibold">CNAPP Dashboard</h1>
        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <Button variant="subtle" onClick={() => openDialog({ type: 'addWidget', categoryId })}>
            Add Widget
            <Plus size={16} aria-hidden />
          </Button>
          <IconButton icon={RefreshCw} label="Refresh dashboard" className={toolClass} onClick={refresh} />
          <Popover icon={EllipsisVertical} label="Dashboard options" buttonClassName={toolClass}>
            <PopoverItem icon={FolderPlus} onClick={addCategory}>
              Add category
            </PopoverItem>
            <PopoverItem icon={ListChecks} onClick={() => navigate('/assignments')}>
              Manage categories
            </PopoverItem>
          </Popover>
          <div className="relative text-navy">
            <Clock size={18} className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 fill-navy stroke-white" aria-hidden />
            <select
              aria-label="Time range"
              value={timeRange}
              onChange={(event) => setTimeRange(event.target.value)}
              className="h-10 appearance-none rounded border border-navy bg-white pr-9 pl-10 font-semibold"
            >
              {timeRanges.map((range) => (
                <option key={range}>{range}</option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2" aria-hidden />
          </div>
        </div>
      </div>
      <div className="space-y-6">
        {visible.map((category) => (
          <DashboardSection key={category.id} category={category} />
        ))}
      </div>
      {categories.length === 0 && (
        <div className="rounded-card bg-white p-10 text-center shadow-card">
          <p className="mb-4 text-muted">Add a category to start building your dashboard.</p>
          <Button onClick={addCategory}>Add category</Button>
        </div>
      )}
    </>
  )
}
