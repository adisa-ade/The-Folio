<script setup lang="ts">
import { useToast } from '@/composables/useToast'
import type { Toast } from '@/types/extended'

const { toasts, dismiss } = useToast()

const iconMap: Record<Toast['type'], string> = {
  success: 'M5 13l4 4L19 7',
  error: 'M6 18L18 6M6 6l12 12',
  info: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  warning: 'M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z',
}

const colorMap: Record<Toast['type'], string> = {
  success: 'border-green-200 bg-green-50 text-green-800',
  error: 'border-red-200 bg-red-50 text-red-800',
  info: 'border-ink-200 bg-cream-50 text-ink-700',
  warning: 'border-amber-200 bg-amber-50 text-amber-800',
}

const iconColorMap: Record<Toast['type'], string> = {
  success: 'text-green-500',
  error: 'text-red-500',
  info: 'text-accent',
  warning: 'text-amber-500',
}
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none"
      aria-live="polite"
      aria-label="Notifications"
    >
      <TransitionGroup
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-4 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0 scale-100"
        leave-to-class="opacity-0 translate-y-2 scale-95"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="pointer-events-auto flex items-start gap-3 max-w-sm w-full border rounded-xl px-4 py-3 shadow-lg font-body text-sm"
          :class="colorMap[toast.type]"
          role="alert"
        >
          <!-- Icon -->
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-4 h-4 mt-0.5 flex-shrink-0"
            :class="iconColorMap[toast.type]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" :d="iconMap[toast.type]" />
          </svg>

          <!-- Message -->
          <p class="flex-1 leading-snug">{{ toast.message }}</p>

          <!-- Dismiss -->
          <button
            class="flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity"
            :aria-label="`Dismiss notification`"
            @click="dismiss(toast.id)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>
