import { ref } from 'vue'
import type { Toast, ToastType } from '@/types/extended'

const toasts = ref<Toast[]>([])

function generateId(): string {
  return `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export function useToast() {
  function push(message: string, type: ToastType = 'info', duration = 3500): string {
    const id = generateId()
    toasts.value.push({ id, type, message, duration })

    if (duration > 0) {
      setTimeout(() => dismiss(id), duration)
    }

    return id
  }

  function dismiss(id: string) {
    const index = toasts.value.findIndex((t) => t.id === id)
    if (index !== -1) toasts.value.splice(index, 1)
  }

  function clear() {
    toasts.value = []
  }

  // Convenience shorthands
  const success = (msg: string, duration?: number) => push(msg, 'success', duration)
  const error = (msg: string, duration?: number) => push(msg, 'error', duration)
  const info = (msg: string, duration?: number) => push(msg, 'info', duration)
  const warning = (msg: string, duration?: number) => push(msg, 'warning', duration)

  return { toasts, push, dismiss, clear, success, error, info, warning }
}
