<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    message?: string
    showRetry?: boolean    
    showHome?: boolean
  }>(),
  {
    title: 'Nothing here yet',
    message: 'There are no items to display right now.',
    showRetry: false,
    showHome: false,
  },
)

const emit = defineEmits<{
  (e: 'retry'): void
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center py-20 px-6 text-center">    
    <div class="mb-6 relative">
      <div class="w-20 h-20 rounded-2xl bg-cream-200 flex items-center justify-center rotate-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-9 h-9 text-ink-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="1.2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
          />
        </svg>
      </div>
      <div class="absolute -bottom-1 -right-1 w-5 h-5 bg-ink-100 rounded-full flex items-center justify-center">
        <span class="text-[10px] text-ink-400 font-mono">?</span>
      </div>
    </div>

    <h3 class="font-display text-xl font-semibold text-ink-700 mb-2">{{ title }}</h3>
    <p class="font-body text-sm text-ink-400 leading-relaxed max-w-xs mb-6">{{ message }}</p>

    <div class="flex gap-3">
      <button
        v-if="showRetry"
        class="px-5 py-2 bg-ink-800 text-cream-50 font-body text-sm rounded-full hover:bg-accent transition-colors"
        @click="emit('retry')"
      >
        Try again
      </button>
      <RouterLink
        v-if="showHome"
        to="/"
        class="px-5 py-2 border border-ink-200 text-ink-600 font-body text-sm rounded-full hover:border-ink-400 transition-colors"
      >
        Go home
      </RouterLink>
    </div>
  </div>
</template>
