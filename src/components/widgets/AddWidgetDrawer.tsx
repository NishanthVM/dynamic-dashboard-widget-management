import { useState } from 'react'
import { useDashboardStore } from '../../store/dashboardStore'
import { useUiStore } from '../../store/uiStore'
import type { WidgetDetails } from '../../types/dashboard'
import { Dialog } from '../ui/Dialog'
import { ExistingWidgetPicker } from './ExistingWidgetPicker'
import { WidgetForm } from './WidgetForm'

const modes = [
  { id: 'new', label: 'Create new' },
  { id: 'existing', label: 'Choose existing' },
]

export function AddWidgetDrawer({ categoryId }: { categoryId?: string }) {
  const addWidget = useDashboardStore((state) => state.addWidget)
  const closeDialog = useUiStore((state) => state.closeDialog)
  const showToast = useUiStore((state) => state.showToast)
  const [mode, setMode] = useState('new')

  const handleCreate = (details: WidgetDetails, selectedCategoryId: string) => {
    addWidget(details, selectedCategoryId)
    closeDialog()
    showToast(`${details.name.trim()} added`)
  }

  return (
    <Dialog title="Add Widget" placement="right" onClose={closeDialog}>
      <div className="px-4 pt-4 pb-2 sm:px-6">
        <p className="mb-4 text-base">Personalise your dashboard by adding the following widget</p>
        <div role="group" aria-label="Widget source" className="inline-flex rounded-lg bg-canvas p-1">
          {modes.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={mode === id}
              onClick={() => setMode(id)}
              className={`h-9 rounded-md px-4 font-medium ${mode === id ? 'bg-white text-navy-deep shadow-sm' : 'text-muted hover:text-ink'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {mode === 'new' ? (
        <WidgetForm
          initialCategoryId={categoryId}
          submitLabel="Add Widget"
          onSubmit={handleCreate}
          onCancel={closeDialog}
        />
      ) : (
        <ExistingWidgetPicker initialCategoryId={categoryId} />
      )}
    </Dialog>
  )
}
