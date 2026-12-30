export interface ChartSegment {
  label: string
  value: number
  color: string
}

export interface Widget {
  id: string
  name: string
  text: string
  /** `text` renders the description only; the others also draw `segments`. */
  type: 'text' | 'donut' | 'bar'
  segments?: ChartSegment[]
  /** Headline figure. Defaults to the sum of the segments. */
  total?: number
  totalLabel?: string
}

export interface Category {
  id: string
  name: string
  /** Compact label used in tabs and the assignment table. */
  shortName: string
  description?: string
}

/** Widgets are stored once; categories refer to them by id. */
export interface DashboardData {
  categories: Category[]
  widgets: Widget[]
  categoryWidgetIds: Record<string, string[]>
}

export type WidgetDetails = Pick<Widget, 'name' | 'text'>
