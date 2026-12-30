import { EllipsisVertical, ListChecks, Plus, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router'
import { useDashboardStore } from '../../store/dashboardStore'
import { useUiStore } from '../../store/uiStore'
import type { Category } from '../../types/dashboard'
import { Button } from '../ui/Button'
import { Popover, PopoverItem } from '../ui/Popover'
import { WidgetCard } from './WidgetCard'

export function DashboardSection({ category }: { category: Category }) {
  const widgetIds = useDashboardStore((state) => state.categoryWidgetIds[category.id]) ?? []
  const deleteCategory = useDashboardStore((state) => state.deleteCategory)
  const openDialog = useUiStore((state) => state.openDialog)
  const showToast = useUiStore((state) => state.showToast)
  const navigate = useNavigate()

  const addWidget = () => openDialog({ type: 'addWidget', categoryId: category.id })
  const confirmDelete = () =>
    openDialog({
      type: 'confirm',
      title: 'Delete category',
      message: `Delete “${category.name}”? Its widgets stay available and can be assigned to other categories.`,
      confirmLabel: 'Delete category',
      onConfirm: () => {
        deleteCategory(category.id)
        showToast(`${category.name} deleted`)
      },
    })

  return (
    <section aria-labelledby={`${category.id}-title`}>
      <div className="mb-1 flex items-center gap-3">
        <h2 id={`${category.id}-title`} className="min-w-0 text-base font-semibold wrap-anywhere">
          {category.name}
        </h2>
        <span className="shrink-0 rounded-full bg-field px-2 py-0.5 text-xs font-medium text-navy">
          {widgetIds.length} {widgetIds.length === 1 ? 'widget' : 'widgets'}
        </span>
        {category.description && (
          <p className="hidden truncate text-xs text-muted md:block">{category.description}</p>
        )}
        <div className="ml-auto">
          <Popover icon={EllipsisVertical} label={`Manage ${category.name}`} buttonClassName="hover:bg-white">
            <PopoverItem icon={Plus} onClick={addWidget}>
              Add widget
            </PopoverItem>
            <PopoverItem icon={ListChecks} onClick={() => navigate('/assignments')}>
              Manage assignments
            </PopoverItem>
            <PopoverItem icon={Trash2} danger onClick={confirmDelete}>
              Delete category
            </PopoverItem>
          </Popover>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {widgetIds.map((widgetId) => (
          <WidgetCard key={widgetId} widgetId={widgetId} category={category} />
        ))}
        <div className="flex min-h-28 items-center justify-center rounded-card bg-ghost shadow-card md:min-h-64">
          <Button variant="subtle" onClick={addWidget} aria-label={`Add widget to ${category.name}`}>
            <Plus size={18} aria-hidden />
            Add Widget
          </Button>
        </div>
      </div>
    </section>
  )
}
