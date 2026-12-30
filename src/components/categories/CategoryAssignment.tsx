import { Pencil, Trash2 } from 'lucide-react'
import { useDashboardStore } from '../../store/dashboardStore'
import { useUiStore } from '../../store/uiStore'
import type { Widget } from '../../types/dashboard'
import { categoriesOfWidget } from '../../utils/widgets'
import { IconButton } from '../ui/IconButton'

/** Widget by category table. Each checkbox saves immediately. */
export function CategoryAssignment() {
  const { categories, widgets, categoryWidgetIds, assignWidget, unassignWidget, deleteWidget } =
    useDashboardStore()
  const openDialog = useUiStore((state) => state.openDialog)
  const showToast = useUiStore((state) => state.showToast)

  const confirmDelete = (widget: Widget) =>
    openDialog({
      type: 'confirm',
      title: 'Delete widget',
      message: `Permanently delete “${widget.name}” from every category? This can’t be undone.`,
      confirmLabel: 'Delete widget',
      onConfirm: () => {
        deleteWidget(widget.id)
        showToast(`${widget.name} deleted`)
      },
    })

  if (widgets.length === 0)
    return (
      <p className="rounded-card bg-white p-10 text-center text-muted shadow-card">
        There are no widgets yet. Use Add Widget to create the first one.
      </p>
    )

  return (
    <div className="relative overflow-x-auto rounded-card bg-white shadow-card">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="sticky left-0 z-10 min-w-40 bg-white px-4 py-3 font-semibold sm:min-w-64">
              Widget Name
            </th>
            {categories.map((category) => (
              <th key={category.id} scope="col" className="min-w-32 px-3 py-3 text-center text-xs font-semibold wrap-anywhere">
                {category.name}
              </th>
            ))}
            <th scope="col" className="px-4 py-3 text-right text-xs font-semibold">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {widgets.map((widget) => (
            <tr key={widget.id} className="group hover:bg-canvas">
              <th scope="row" className="sticky left-0 z-10 bg-white px-4 py-2.5 font-medium wrap-anywhere group-hover:bg-canvas">
                {widget.name}
                {categoriesOfWidget(widget.id, { categories, categoryWidgetIds }).length === 0 && (
                  <span className="block text-xs font-normal text-muted">Not assigned</span>
                )}
              </th>
              {categories.map((category) => {
                const checked = categoryWidgetIds[category.id]?.includes(widget.id) ?? false
                return (
                  <td key={category.id} className="p-0 text-center">
                    <label className="inline-flex size-11 cursor-pointer items-center justify-center">
                      <input
                        type="checkbox"
                        aria-label={`${widget.name} in ${category.name}`}
                        className="size-4 cursor-pointer accent-navy-deep"
                        checked={checked}
                        onChange={() =>
                          (checked ? unassignWidget : assignWidget)(widget.id, category.id)
                        }
                      />
                    </label>
                  </td>
                )
              })}
              <td className="px-4 py-1 text-right whitespace-nowrap">
                <IconButton
                  icon={Pencil}
                  label={`Edit ${widget.name}`}
                  onClick={() => openDialog({ type: 'editWidget', widgetId: widget.id })}
                />
                <IconButton
                  icon={Trash2}
                  label={`Delete ${widget.name} permanently`}
                  className="hover:text-danger"
                  onClick={() => confirmDelete(widget)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
