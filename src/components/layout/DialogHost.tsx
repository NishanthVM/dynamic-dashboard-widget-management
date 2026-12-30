import { useUiStore } from '../../store/uiStore'
import { AddCategoryModal } from '../categories/AddCategoryModal'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import { AddWidgetDrawer } from '../widgets/AddWidgetDrawer'
import { EditWidgetModal } from '../widgets/EditWidgetModal'

/** Renders whichever dialog is open, so any component can open one without prop drilling. */
export function DialogHost() {
  const dialog = useUiStore((state) => state.dialog)
  const closeDialog = useUiStore((state) => state.closeDialog)

  switch (dialog?.type) {
    case 'addWidget':
      return <AddWidgetDrawer categoryId={dialog.categoryId} />
    case 'editWidget':
      return <EditWidgetModal widgetId={dialog.widgetId} />
    case 'addCategory':
      return <AddCategoryModal />
    case 'confirm':
      return (
        <Dialog title={dialog.title} onClose={closeDialog}>
          <p className="p-4 leading-relaxed wrap-anywhere sm:px-6">{dialog.message}</p>
          <div className="flex justify-end gap-2 p-4">
            <Button variant="outline" autoFocus onClick={closeDialog}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                dialog.onConfirm()
                closeDialog()
              }}
            >
              {dialog.confirmLabel}
            </Button>
          </div>
        </Dialog>
      )
    default:
      return null
  }
}
