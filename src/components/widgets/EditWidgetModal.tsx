import { useDashboardStore } from '../../store/dashboardStore'
import { useUiStore } from '../../store/uiStore'
import { Dialog } from '../ui/Dialog'
import { WidgetForm } from './WidgetForm'

export function EditWidgetModal({ widgetId }: { widgetId: string }) {
  const widget = useDashboardStore((state) => state.widgets.find(({ id }) => id === widgetId))
  const updateWidget = useDashboardStore((state) => state.updateWidget)
  const closeDialog = useUiStore((state) => state.closeDialog)
  const showToast = useUiStore((state) => state.showToast)
  if (!widget) return null

  return (
    <Dialog title="Edit Widget" onClose={closeDialog}>
      <WidgetForm
        widget={widget}
        submitLabel="Save"
        onCancel={closeDialog}
        onSubmit={(details) => {
          updateWidget(widget.id, details)
          closeDialog()
          showToast(`${details.name.trim()} updated`)
        }}
      />
    </Dialog>
  )
}
