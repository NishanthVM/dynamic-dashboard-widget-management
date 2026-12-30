import { useState, type FormEvent } from 'react'
import { useDashboardStore } from '../../store/dashboardStore'
import type { Widget, WidgetDetails } from '../../types/dashboard'
import { validateWidget } from '../../utils/widgets'
import { Button } from '../ui/Button'
import { Field } from '../ui/Field'

interface WidgetFormProps {
  /** The widget being edited. Omit it to create one, which also asks for a category. */
  widget?: Widget
  initialCategoryId?: string
  submitLabel: string
  onSubmit: (details: WidgetDetails, categoryId: string) => void
  onCancel: () => void
}

export function WidgetForm({ widget, initialCategoryId = '', submitLabel, onSubmit, onCancel }: WidgetFormProps) {
  const widgets = useDashboardStore((state) => state.widgets)
  const categories = useDashboardStore((state) => state.categories)
  const [name, setName] = useState(widget?.name ?? '')
  const [text, setText] = useState(widget?.text ?? '')
  const [categoryId, setCategoryId] = useState(initialCategoryId)
  const [submitted, setSubmitted] = useState(false)

  const errors = {
    ...validateWidget({ name, text }, widgets, widget?.id),
    ...(!widget && !categoryId && { category: 'Select a category.' }),
  }
  const shown: typeof errors = submitted ? errors : {}

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    const firstInvalid = (['name', 'text', 'category'] as const).find((field) => errors[field])
    if (firstInvalid) {
      const control = event.currentTarget.elements.namedItem(firstInvalid)
      if (control instanceof HTMLElement) control.focus()
    } else onSubmit({ name, text }, categoryId)
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:px-6">
        <Field label="Widget Name" error={shown.name}>
          {(props) => (
            <input
              {...props}
              name="name"
              autoFocus
              autoComplete="off"
              maxLength={80}
              placeholder="Enter widget name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          )}
        </Field>
        <Field label="Widget Text" error={shown.text}>
          {(props) => (
            <textarea
              {...props}
              name="text"
              rows={4}
              maxLength={400}
              placeholder="Enter widget description"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
          )}
        </Field>
        {!widget && (
          <Field label="Category" error={shown.category}>
            {(props) => (
              <select
                {...props}
                name="category"
                value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            )}
          </Field>
        )}
      </div>
      <DialogActions submitLabel={submitLabel} onCancel={onCancel} />
    </form>
  )
}

export function DialogActions({ submitLabel, onCancel }: { submitLabel: string; onCancel: () => void }) {
  return (
    <div className="flex shrink-0 justify-end gap-2 p-4">
      <Button variant="outline" className="min-w-28" onClick={onCancel}>
        Cancel
      </Button>
      <Button type="submit" className="min-w-28">
        {submitLabel}
      </Button>
    </div>
  )
}
