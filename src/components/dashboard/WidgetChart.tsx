import type { ChartSegment, Widget } from '../../types/dashboard'

function NoData() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3">
      <svg viewBox="0 0 50 50" className="size-12 text-slate-300" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M2 36h6v12H2zM12 32h6v16h-6zM22 24h6v24h-6zM32 28h6v20h-6zM42 12h6v36h-6z" />
        <path d="M4 24l10-4 11-8 10 5L46 2" />
      </svg>
      <p>No Graph data available!</p>
    </div>
  )
}

function Legend({ segments, className }: { segments: ChartSegment[]; className: string }) {
  return (
    <ul className={className}>
      {segments.map(({ label, value, color }) => (
        <li key={label} className="flex items-center gap-2.5">
          <span className="size-3 shrink-0 rounded-[4px]" style={{ background: color }} />
          <span>
            {label} ({value})
          </span>
        </li>
      ))}
    </ul>
  )
}

function Donut({ segments, sum, total, totalLabel }: { segments: ChartSegment[]; sum: number; total: number; totalLabel: string }) {
  const share = (value: number) => (value / sum) * 100
  return (
    <div className="mt-3 flex flex-1 items-center gap-6 sm:gap-10">
      <div className="relative size-32 shrink-0 sm:size-38">
        {/* Segments run anticlockwise from the top, as in the reference design. */}
        <svg viewBox="0 0 170 170" aria-hidden>
          <g transform="translate(85 85) scale(-1 1) rotate(-90)">
            {segments.map(({ label, value, color }, index) => {
              const start = share(segments.slice(0, index).reduce((n, s) => n + s.value, 0))
              return (
                <circle
                  key={label}
                  r="70"
                  fill="none"
                  stroke={color}
                  strokeWidth="29"
                  pathLength={100}
                  strokeDasharray={`${Math.max(share(value) - 0.3, 0.1)} 100`}
                  strokeDashoffset={-start}
                />
              )
            })}
          </g>
        </svg>
        <p className="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">
          <span className="text-lg font-semibold">{total}</span>
          <span className="text-xs">{totalLabel}</span>
        </p>
      </div>
      <Legend segments={segments} className="min-w-0 space-y-1.5" />
    </div>
  )
}

function StackedBar({ segments, total, totalLabel }: { segments: ChartSegment[]; total: number; totalLabel: string }) {
  return (
    <div className="mt-3 flex-1">
      <p className="flex items-baseline gap-2">
        <span className="text-base font-semibold">{total}</span>
        <span className="text-xs">{totalLabel}</span>
      </p>
      <div className="mt-2 mb-4 flex h-4 overflow-hidden rounded-full" aria-hidden>
        {segments.map(({ label, value, color }) => (
          <span key={label} style={{ flexGrow: value, background: color }} />
        ))}
      </div>
      <Legend segments={segments} className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:px-5" />
    </div>
  )
}

export function WidgetChart({ widget }: { widget: Widget }) {
  const segments = widget.segments ?? []
  const sum = segments.reduce((result, segment) => result + segment.value, 0)
  if (sum === 0) return <NoData />

  const props = { segments, total: widget.total ?? sum, totalLabel: widget.totalLabel ?? 'Total' }
  return widget.type === 'donut' ? <Donut sum={sum} {...props} /> : <StackedBar {...props} />
}
