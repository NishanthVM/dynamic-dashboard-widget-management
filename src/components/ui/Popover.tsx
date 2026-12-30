import type { LucideIcon } from 'lucide-react'
import { useCallback, useState, type ReactNode } from 'react'
import { useDismiss } from '../../hooks/useDismiss'
import { IconButton } from './IconButton'

interface PopoverProps {
  icon: LucideIcon
  label: string
  buttonClassName?: string
  children: ReactNode
}

/** Icon button that toggles a small panel. Any click inside the panel closes it. */
export function Popover({ icon, label, buttonClassName, children }: PopoverProps) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const ref = useDismiss<HTMLDivElement>(open, close)

  return (
    <div ref={ref} className="relative">
      <IconButton
        icon={icon}
        label={label}
        aria-expanded={open}
        className={buttonClassName}
        onClick={() => setOpen(!open)}
      />
      {open && (
        <div
          onClick={close}
          className="absolute right-0 z-20 mt-1 w-56 rounded-lg border border-line bg-white p-1 shadow-lg"
        >
          {children}
        </div>
      )}
    </div>
  )
}

interface PopoverItemProps {
  icon: LucideIcon
  danger?: boolean
  onClick: () => void
  children: ReactNode
}

export function PopoverItem({ icon: Icon, danger, onClick, children }: PopoverItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left hover:bg-canvas ${danger ? 'text-danger' : ''}`}
    >
      <Icon size={16} aria-hidden />
      {children}
    </button>
  )
}
