import { FolderPlus, Plus } from 'lucide-react'
import { CategoryAssignment } from '../components/categories/CategoryAssignment'
import { Button } from '../components/ui/Button'
import { useUiStore } from '../store/uiStore'

export function AssignmentsPage() {
  const openDialog = useUiStore((state) => state.openDialog)

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div>
          <h1 className="text-lg font-semibold">Manage Categories</h1>
          <p className="text-muted">Tick a category to show the widget there. Changes save as you make them.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="subtle" onClick={() => openDialog({ type: 'addCategory' })}>
            <FolderPlus size={16} aria-hidden />
            Add Category
          </Button>
          <Button variant="subtle" onClick={() => openDialog({ type: 'addWidget' })}>
            <Plus size={16} aria-hidden />
            Add Widget
          </Button>
        </div>
      </div>
      <CategoryAssignment />
    </>
  )
}
