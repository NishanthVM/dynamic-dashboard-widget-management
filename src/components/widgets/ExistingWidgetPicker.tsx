import { useState, type FormEvent } from 'react'
import { useDashboardStore } from '../../store/dashboardStore'
import { useUiStore } from '../../store/uiStore'
import { Tabs } from '../ui/Tabs'
import { DialogActions } from './WidgetForm'

/** Checklist of every widget per category. Nothing is saved until Confirm. */
export function ExistingWidgetPicker({ initialCategoryId }: { initialCategoryId?: string }) {
  const { categories, widgets, categoryWidgetIds, setAssignments } = useDashboardStore()
  const closeDialog = useUiStore((state) => state.closeDialog)
  const showToast = useUiStore((state) => state.showToast)
  const [draft, setDraft] = useState(categoryWidgetIds)
  const [categoryId, setCategoryId] = useState(initialCategoryId ?? categories[0]?.id ?? '')

  const selected = draft[categoryId] ?? []
  const toggle = (widgetId: string) =>
    setDraft({
      ...draft,
      [categoryId]: selected.includes(widgetId)
        ? selected.filter((id) => id !== widgetId)
        : [...selected, widgetId],
    })

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setAssignments(draft)
    closeDialog()
    showToast('Dashboard updated')
  }

  if (categories.length === 0)
    return <p className="p-6 text-muted">Add a category first, then choose its widgets here.</p>

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
      <div className="px-2">
        <Tabs
          label="Category"
          options={categories.map(({ id, shortName }) => ({ id, label: shortName }))}
          value={categoryId}
          onChange={setCategoryId}
        />
      </div>
      <ul className="flex-1 space-y-2 overflow-y-auto p-4 sm:px-6">
        {widgets.map((widget) => (
          <li key={widget.id}>
            <label className="flex min-h-10 cursor-pointer items-center gap-3 rounded border border-line px-3 py-2 hover:bg-canvas">
              <input
                type="checkbox"
                className="size-4 shrink-0 accent-navy-deep"
                checked={selected.includes(widget.id)}
                onChange={() => toggle(widget.id)}
              />
              <span className="min-w-0 wrap-anywhere">{widget.name}</span>
            </label>
          </li>
        ))}
      </ul>
      <DialogActions submitLabel="Confirm" onCancel={closeDialog} />
    </form>
  )
}
