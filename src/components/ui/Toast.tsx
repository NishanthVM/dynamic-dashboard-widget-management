import { CircleCheck } from 'lucide-react'
import { useEffect } from 'react'
import { useUiStore } from '../../store/uiStore'

export function Toast() {
  const toast = useUiStore((state) => state.toast)
  const hideToast = useUiStore((state) => state.hideToast)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(hideToast, 4000)
    return () => clearTimeout(timer)
  }, [toast, hideToast])

  // The live region stays mounted so screen readers notice text being added to it.
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-6 z-40 flex justify-center">
      {toast && (
        <p className="flex items-center gap-3 rounded-lg bg-navy-deep px-4 py-3 text-white shadow-lg">
          <CircleCheck size={18} className="shrink-0 text-emerald-400" aria-hidden />
          {toast.message}
        </p>
      )}
    </div>
  )
}
