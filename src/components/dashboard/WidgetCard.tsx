import { Pencil, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useDashboardStore } from '../../store/dashboardStore'
import { useUiStore } from '../../store/uiStore'
import type { Category } from '../../types/dashboard'
import { IconButton } from '../ui/IconButton'
import { WidgetChart } from './WidgetChart'

export function WidgetCard({ widgetId, category }: { widgetId: string; category: Category }) {
  const widget = useDashboardStore((state) => state.widgets.find(({ id }) => id === widgetId))
  const unassignWidget = useDashboardStore((state) => state.unassignWidget)
  const openDialog = useUiStore((state) => state.openDialog)
  const showToast = useUiStore((state) => state.showToast)

  // Search results link here with the widget id as the hash.
  const location = useLocation()
  const isTarget = location.hash === `#${widgetId}`
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (isTarget) ref.current?.scrollIntoView({ block: 'center' })
  }, [isTarget, location.key])

  if (!widget) return null

  const remove = () => {
    unassignWidget(widget.id, category.id)
    showToast(`${widget.name} removed from ${category.name}`)
  }

  return (
    <article
      ref={ref}
      className={`flex min-h-64 flex-col rounded-card bg-white p-4 shadow-card transition-shadow hover:shadow-md ${isTarget ? 'ring-2 ring-navy' : ''}`}
    >
      <div className="flex items-start gap-2">
        <h3 className="min-w-0 flex-1 pt-1.5 font-semibold wrap-anywhere">{widget.name}</h3>
        <div className="-mt-0.5 -mr-1.5 flex">
          <IconButton
            icon={Pencil}
            label={`Edit ${widget.name}`}
            onClick={() => openDialog({ type: 'editWidget', widgetId: widget.id })}
          />
          <IconButton
            icon={X}
            label={`Remove ${widget.name} from ${category.name}`}
            className="hover:text-danger"
            onClick={remove}
          />
        </div>
      </div>
      {widget.type === 'text' ? (
        <p className="mt-2 leading-relaxed wrap-anywhere whitespace-pre-line text-muted">
          {widget.text}
        </p>
      ) : (
        <>
          <p className="text-xs wrap-anywhere text-muted">{widget.text}</p>
          <WidgetChart widget={widget} />
        </>
      )}
    </article>
  )
}
