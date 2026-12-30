import { Button } from '../components/ui/Button'
import { useDashboardStore } from '../store/dashboardStore'
import { useUiStore } from '../store/uiStore'

export function SettingsPage() {
  const resetDashboard = useDashboardStore((state) => state.resetDashboard)
  const openDialog = useUiStore((state) => state.openDialog)
  const showToast = useUiStore((state) => state.showToast)

  const confirmReset = () =>
    openDialog({
      type: 'confirm',
      title: 'Reset dashboard',
      message: 'Restore the sample categories and widgets? Everything you added or changed will be lost.',
      confirmLabel: 'Reset dashboard',
      onConfirm: () => {
        resetDashboard()
        showToast('Dashboard reset')
      },
    })

  return (
    <>
      <h1 className="mb-5 text-lg font-semibold">Settings</h1>
      <section className="flex max-w-2xl flex-wrap items-center justify-between gap-4 rounded-card bg-white p-5 shadow-card">
        <div className="max-w-md">
          <h2 className="font-semibold">Dashboard data</h2>
          <p className="mt-1 text-muted">
            Your changes are saved in this browser only. Resetting brings back the sample data.
          </p>
        </div>
        <Button variant="danger" onClick={confirmReset}>
          Reset dashboard
        </Button>
      </section>
    </>
  )
}
