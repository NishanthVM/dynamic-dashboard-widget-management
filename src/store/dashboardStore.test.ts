import { beforeEach, expect, test, vi } from 'vitest'
import { categoriesOfWidget, searchWidgets, validateWidget } from '../utils/widgets'

const saved = new Map<string, string>()
vi.stubGlobal('window', {
  localStorage: {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
    removeItem: (key: string) => saved.delete(key),
  },
})
const { useDashboardStore, STORAGE_KEY } = await import('./dashboardStore')
const store = () => useDashboardStore.getState()

beforeEach(() => store().resetDashboard())

test('adds a trimmed widget to the chosen category and persists it', () => {
  store().addWidget({ name: '  New  ', text: ' Body ' }, 'cwpp')
  const widget = store().widgets.at(-1)!
  expect(widget).toMatchObject({ name: 'New', text: 'Body' })
  expect(store().categoryWidgetIds.cwpp).toContain(widget.id)
  expect(saved.get(STORAGE_KEY)).toContain(widget.id)
})

test('assigning twice keeps one association', () => {
  store().assignWidget('widget-010', 'cwpp')
  store().assignWidget('widget-010', 'cwpp')
  expect(store().categoryWidgetIds.cwpp.filter((id) => id === 'widget-010')).toHaveLength(1)
})

test('removing from one category leaves the others and the widget itself', () => {
  store().unassignWidget('widget-001', 'cspm-executive')
  expect(categoriesOfWidget('widget-001', store()).map((c) => c.id)).toEqual(['cloud-security'])
  store().unassignWidget('widget-001', 'cloud-security')
  expect(store().widgets.some((w) => w.id === 'widget-001')).toBe(true)
})

test('deleting a widget clears every association', () => {
  store().deleteWidget('widget-001')
  expect(Object.values(store().categoryWidgetIds).flat()).not.toContain('widget-001')
})

test('deleting a category keeps its widgets', () => {
  const count = store().widgets.length
  store().deleteCategory('cwpp')
  expect(store().categoryWidgetIds).not.toHaveProperty('cwpp')
  expect(store().widgets).toHaveLength(count)
})

test('search is partial, case-insensitive and covers name and text', () => {
  const names = (query: string) => searchWidgets(store().widgets, query).map((w) => w.name)
  expect(names('cLOUd')).toEqual(
    expect.arrayContaining(['Cloud Accounts', 'Cloud Security Score', 'Cloud Infrastructure Monitoring']),
  )
  expect(names('suspicious')).toEqual(['Threat Detection'])
  expect(names('   ')).toEqual([])
})

test('validation rejects blanks and duplicate names, but allows keeping your own', () => {
  const { widgets } = store()
  expect(Object.keys(validateWidget({ name: ' ', text: '' }, widgets))).toEqual(['name', 'text'])
  expect(validateWidget({ name: 'cloud accounts ', text: 'x' }, widgets).name).toBeTruthy()
  expect(validateWidget({ name: 'Cloud Accounts', text: 'x' }, widgets, 'widget-001')).toEqual({})
})
