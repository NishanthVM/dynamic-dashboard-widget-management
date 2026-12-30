import { create } from 'zustand'

export type DialogState =
  | { type: 'addWidget'; categoryId?: string }
  | { type: 'editWidget'; widgetId: string }
  | { type: 'addCategory' }
  | {
      type: 'confirm'
      title: string
      message: string
      confirmLabel: string
      onConfirm: () => void
    }

interface UiStore {
  dialog: DialogState | null
  toast: { id: number; message: string } | null
  openDialog: (dialog: DialogState) => void
  closeDialog: () => void
  showToast: (message: string) => void
  hideToast: () => void
}

/** Transient interface state. Deliberately not persisted. */
export const useUiStore = create<UiStore>()((set) => ({
  dialog: null,
  toast: null,
  openDialog: (dialog) => set({ dialog }),
  closeDialog: () => set({ dialog: null }),
  showToast: (message) => set({ toast: { id: Date.now(), message } }),
  hideToast: () => set({ toast: null }),
}))
