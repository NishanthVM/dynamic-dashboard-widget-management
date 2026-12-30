import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'

const placements = {
  modal: 'm-auto w-[min(28rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] rounded-xl',
  right: 'ml-auto h-dvh max-h-none w-full max-w-3xl md:w-[45vw] md:min-w-[34rem]',
  left: 'mr-auto h-dvh max-h-none w-72 max-w-[85vw]',
}

interface DialogProps {
  title: string
  placement?: keyof typeof placements
  /** Hides the navy title bar; the title is still announced. */
  bare?: boolean
  onClose: () => void
  children: ReactNode
}

/** Native modal dialog: the browser supplies the focus trap, Escape and backdrop. */
export function Dialog({ title, placement = 'modal', bare, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const opener = useRef<Element | null>(null)

  useEffect(() => {
    opener.current ??= document.activeElement
    if (!ref.current?.open) ref.current?.showModal()
    return () => {
      if (opener.current instanceof HTMLElement) opener.current.focus()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onMouseDown={(event) => {
        // Only the backdrop reports the dialog element itself as the target.
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className={`overflow-hidden bg-white text-ink shadow-2xl backdrop:bg-black/50 ${placements[placement]}`}
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        {!bare && (
          <header className="flex h-12 shrink-0 items-center justify-between bg-navy pr-1.5 pl-6 text-white">
            <h2 className="truncate font-medium">{title}</h2>
            <button
              type="button"
              aria-label="Close"
              onClick={() => ref.current?.close()}
              className="inline-flex size-9 items-center justify-center rounded-lg hover:bg-white/10 focus-visible:outline-white"
            >
              <X size={20} aria-hidden />
            </button>
          </header>
        )}
        {children}
      </div>
    </dialog>
  )
}
