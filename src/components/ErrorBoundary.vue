<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'ErrorBoundary',

  props: {
    fallbackTitle: {
      type: String,
      default: 'Something went wrong',
    },
    fallbackMessage: {
      type: String,
      default: 'An unexpected error occurred. Please try again.',
    },
  },

  emits: ['error'],

  setup(_props, { emit }) {
    const hasError = ref(false)
    const errorMessage = ref('')

    return { hasError, errorMessage, emit }
  },

  errorCaptured(err: unknown, _instance, info: string) {
    this.hasError = true
    this.errorMessage = err instanceof Error ? err.message : String(err)
    this.emit('error', { error: err, info })
    console.error('[ErrorBoundary] Captured error:', err, info)
    return false 
  },
})
</script>

<template>
  <div v-if="hasError" class="error-boundary">
    <div class="min-h-[40vh] flex items-center justify-center px-6">
      <div class="text-center max-w-md">
        <div class="mb-6 flex justify-center">
          <div class="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-8 h-8 text-accent"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
              />
            </svg>
          </div>
        </div>

        <h2 class="font-display text-2xl font-semibold text-ink-800 mb-3">
          {{ fallbackTitle }}
        </h2>
        <p class="font-body text-ink-500 mb-2 leading-relaxed">
          {{ fallbackMessage }}
        </p>
        <p
          v-if="errorMessage"
          class="text-xs font-mono text-ink-400 bg-cream-200 px-3 py-2 rounded mb-6 break-all"
        >
          {{ errorMessage }}
        </p>

        <div class="flex gap-3 justify-center">
          <button
            class="px-5 py-2.5 bg-ink-800 text-cream-50 font-body text-sm font-medium rounded-full hover:bg-accent transition-colors duration-200"
            @click="$router.push('/')"
          >
            Go Home
          </button>
          <button
            class="px-5 py-2.5 border border-ink-200 text-ink-600 font-body text-sm font-medium rounded-full hover:border-ink-400 transition-colors duration-200"
            @click="$router.go(-1)"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  </div>
  <slot v-else />
</template>
