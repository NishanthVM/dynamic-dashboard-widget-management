import { useId, type ReactNode } from 'react'

interface ControlProps {
  id: string
  required: true
  'aria-invalid': boolean
  'aria-describedby': string | undefined
  className: string
}

interface FieldProps {
  label: string
  error?: string
  children: (props: ControlProps) => ReactNode
}

/** Label, control and error message, wired together for assistive technology. */
export function Field({ label, error, children }: FieldProps) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
      </label>
      {children({
        id,
        required: true,
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? `${id}-error` : undefined,
        className: `w-full rounded-lg border bg-white px-3 py-2.5 text-base placeholder:text-muted/80 sm:text-sm ${error ? 'border-danger' : 'border-line'}`,
      })}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
