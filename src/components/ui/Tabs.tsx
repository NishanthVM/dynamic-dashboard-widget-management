interface TabsProps {
  label: string
  options: { id: string; label: string }[]
  value: string
  onChange: (id: string) => void
}

export function Tabs({ label, options, value, onChange }: TabsProps) {
  return (
    <div role="group" aria-label={label} className="flex overflow-x-auto">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className={`h-11 min-w-22 shrink-0 border-b-2 px-4 font-medium tracking-wide whitespace-nowrap -outline-offset-2! transition-colors ${
            option.id === value
              ? 'border-navy-deep text-navy-deep'
              : 'border-line text-muted hover:text-ink'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
