import { Search, X } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useDismiss } from '../../hooks/useDismiss'
import { useDashboardStore } from '../../store/dashboardStore'
import { categoriesOfWidget, searchWidgets } from '../../utils/widgets'

export function WidgetSearch() {
  const widgets = useDashboardStore((state) => state.widgets)
  const categories = useDashboardStore((state) => state.categories)
  const categoryWidgetIds = useDashboardStore((state) => state.categoryWidgetIds)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const close = useCallback(() => setOpen(false), [])
  const ref = useDismiss<HTMLDivElement>(open, close)

  const term = query.trim()
  const results = searchWidgets(widgets, query)
  const clear = () => {
    setQuery('')
    inputRef.current?.focus()
  }

  return (
    <div ref={ref} role="search" className="relative w-full lg:max-w-lg">
      <Search size={18} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" aria-hidden />
      <input
        ref={inputRef}
        type="text"
        aria-label="Search all widgets"
        placeholder="Search anything..."
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
        }}
        className="h-10 w-full rounded-md border-2 border-field bg-canvas pr-10 pl-10 text-base placeholder:text-muted sm:text-sm lg:h-9"
      />
      {query && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={clear}
          className="absolute top-1/2 right-1 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded text-muted hover:text-ink"
        >
          <X size={16} aria-hidden />
        </button>
      )}
      {open && term && (
        <div className="absolute inset-x-0 z-30 mt-2 max-h-[min(28rem,70dvh)] overflow-y-auto rounded-lg border border-line bg-white shadow-xl">
          <p role="status" className="px-4 pt-3 pb-1 text-xs text-muted">
            {results.length === 0
              ? 'No results'
              : `${results.length} ${results.length === 1 ? 'widget' : 'widgets'} found`}
          </p>
          {results.length === 0 ? (
            <div className="px-4 pt-3 pb-6 text-center">
              <p className="font-medium wrap-anywhere">No widgets match “{term}”</p>
              <p className="mt-1 text-muted">Try part of a widget’s name or description.</p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {results.map((widget) => {
                const assigned = categoriesOfWidget(widget.id, { categories, categoryWidgetIds })
                return (
                  <li key={widget.id} className="px-4 py-3">
                    <p className="font-medium wrap-anywhere">{widget.name}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs wrap-anywhere text-muted">{widget.text}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs font-medium">
                      {assigned.map((category) => (
                        <Link
                          key={category.id}
                          to={`/category/${category.id}#${widget.id}`}
                          onClick={close}
                          aria-label={`Show ${widget.name} in ${category.name}`}
                          className="rounded-full bg-field px-2.5 py-1 text-navy hover:bg-navy hover:text-white"
                        >
                          {category.name}
                        </Link>
                      ))}
                      {assigned.length === 0 && (
                        <Link
                          to="/assignments"
                          onClick={close}
                          className="rounded-full border border-line px-2.5 py-1 text-muted hover:text-ink"
                        >
                          Not assigned. Choose a category
                        </Link>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
