import type { Toast } from "./Toast";

export type ToastContextType = {
  toasts: Toast[]
  addToast: (message: string, type?: Toast['type'], duration?: number) => void
  removeToast: (id: string) => void
}