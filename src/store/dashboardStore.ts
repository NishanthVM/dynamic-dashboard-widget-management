import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { initialDashboardData } from '../data/initialDashboardData'
import type { DashboardData, WidgetDetails } from '../types/dashboard'
import { createId } from '../utils/widgets'

export const STORAGE_KEY = 'cnapp-dashboard'

interface DashboardStore extends DashboardData {
  timeRange: string
  addWidget: (details: WidgetDetails, categoryId: string) => void
  updateWidget: (widgetId: string, details: WidgetDetails) => void
  deleteWidget: (widgetId: string) => void
  assignWidget: (widgetId: string, categoryId: string) => void
  unassignWidget: (widgetId: string, categoryId: string) => void
  /** Replaces all associations at once (used by the drawer's Confirm button). */
  setAssignments: (categoryWidgetIds: DashboardData['categoryWidgetIds']) => void
  addCategory: (name: string) => void
  deleteCategory: (categoryId: string) => void
  setTimeRange: (timeRange: string) => void
  resetDashboard: () => void
}

const trimmed = ({ name, text }: WidgetDetails) => ({ name: name.trim(), text: text.trim() })

export const useDashboardStore = create<DashboardStore>()(
  persist(
    (set) => ({
      ...initialDashboardData,
      timeRange: 'Last 2 days',

      addWidget: (details, categoryId) =>
        set((state) => {
          const id = createId('widget')
          return {
            widgets: [...state.widgets, { id, type: 'text', ...trimmed(details) }],
            categoryWidgetIds: {
              ...state.categoryWidgetIds,
              [categoryId]: [...(state.categoryWidgetIds[categoryId] ?? []), id],
            },
          }
        }),

      updateWidget: (widgetId, details) =>
        set((state) => ({
          widgets: state.widgets.map((widget) =>
            widget.id === widgetId ? { ...widget, ...trimmed(details) } : widget,
          ),
        })),

      deleteWidget: (widgetId) =>
        set((state) => ({
          widgets: state.widgets.filter((widget) => widget.id !== widgetId),
          categoryWidgetIds: Object.fromEntries(
            Object.entries(state.categoryWidgetIds).map(([categoryId, ids]) => [
              categoryId,
              ids.filter((id) => id !== widgetId),
            ]),
          ),
        })),

      assignWidget: (widgetId, categoryId) =>
        set((state) => {
          const ids = state.categoryWidgetIds[categoryId] ?? []
          if (ids.includes(widgetId)) return state
          return {
            categoryWidgetIds: { ...state.categoryWidgetIds, [categoryId]: [...ids, widgetId] },
          }
        }),

      unassignWidget: (widgetId, categoryId) =>
        set((state) => ({
          categoryWidgetIds: {
            ...state.categoryWidgetIds,
            [categoryId]: (state.categoryWidgetIds[categoryId] ?? []).filter(
              (id) => id !== widgetId,
            ),
          },
        })),

      setAssignments: (categoryWidgetIds) => set({ categoryWidgetIds }),

      addCategory: (name) =>
        set((state) => {
          const id = createId('category')
          return {
            categories: [
              ...state.categories,
              { id, name: name.trim(), shortName: name.trim() },
            ],
            categoryWidgetIds: { ...state.categoryWidgetIds, [id]: [] },
          }
        }),

      deleteCategory: (categoryId) =>
        set((state) => {
          const { [categoryId]: _removed, ...categoryWidgetIds } = state.categoryWidgetIds
          return {
            categories: state.categories.filter((category) => category.id !== categoryId),
            categoryWidgetIds,
          }
        }),

      setTimeRange: (timeRange) => set({ timeRange }),

      resetDashboard: () => set(initialDashboardData),
    }),
    { name: STORAGE_KEY, version: 1 },
  ),
)
