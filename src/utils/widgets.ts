import type { Category, DashboardData, Widget, WidgetDetails } from '../types/dashboard'

export function createId(prefix: string) {
  // Not crypto.randomUUID: it is missing when the app is opened over plain http on a LAN address.
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`
}

const normalize = (value: string) => value.trim().toLowerCase()

export function isNameTaken(name: string, items: { id: string; name: string }[], ownId?: string) {
  return items.some((item) => item.id !== ownId && normalize(item.name) === normalize(name))
}

export type WidgetErrors = Partial<Record<keyof WidgetDetails, string>>

export function validateWidget(details: WidgetDetails, widgets: Widget[], ownId?: string) {
  const errors: WidgetErrors = {}
  if (!details.name.trim()) errors.name = 'Enter a widget name.'
  else if (isNameTaken(details.name, widgets, ownId))
    errors.name = 'A widget with this name already exists.'
  if (!details.text.trim()) errors.text = 'Enter the widget text.'
  return errors
}

/** Case-insensitive partial match on name and text; name matches come first. */
export function searchWidgets(widgets: Widget[], query: string) {
  const term = normalize(query)
  if (!term) return []
  const inName = (widget: Widget) => normalize(widget.name).includes(term)
  return [
    ...widgets.filter(inName),
    ...widgets.filter((widget) => !inName(widget) && normalize(widget.text).includes(term)),
  ]
}

export function categoriesOfWidget(
  widgetId: string,
  { categories, categoryWidgetIds }: Pick<DashboardData, 'categories' | 'categoryWidgetIds'>,
): Category[] {
  return categories.filter((category) => categoryWidgetIds[category.id]?.includes(widgetId))
}
