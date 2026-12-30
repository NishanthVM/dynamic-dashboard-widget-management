import { useState, type FormEvent } from 'react'
import { useDashboardStore } from '../../store/dashboardStore'
import { useUiStore } from '../../store/uiStore'
import { isNameTaken } from '../../utils/widgets'
import { Dialog } from '../ui/Dialog'
import { Field } from '../ui/Field'
import { DialogActions } from '../widgets/WidgetForm'

export function AddCategoryModal() {
  const categories = useDashboardStore((state) => state.categories)
  const addCategory = useDashboardStore((state) => state.addCategory)
  const closeDialog = useUiStore((state) => state.closeDialog)
  const showToast = useUiStore((state) => state.showToast)
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)

  let error: string | undefined
  if (!name.trim()) error = 'Enter a category name.'
  else if (isNameTaken(name, categories)) error = 'A category with this name already exists.'

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (error) return
    addCategory(name)
    closeDialog()
    showToast(`${name.trim()} added`)
  }

  return (
    <Dialog title="Add Category" onClose={closeDialog}>
      <form noValidate onSubmit={handleSubmit}>
        <div className="p-4 sm:px-6">
          <Field label="Category Name" error={submitted ? error : undefined}>
            {(props) => (
              <input
                {...props}
                autoFocus
                autoComplete="off"
                maxLength={60}
                placeholder="Enter category name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            )}
          </Field>
        </div>
        <DialogActions submitLabel="Add Category" onCancel={closeDialog} />
      </form>
    </Dialog>
  )
}
