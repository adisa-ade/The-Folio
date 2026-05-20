<script setup lang="ts">
import { useRouter } from 'vue-router'

withDefaults(defineProps<{
  label?: string
  to?: string
}>(), { label: 'Back' })

const router = useRouter()

function goBack(to?: string) {
  if (to) {
    router.push(to)
  } else if (window.history.length > 2) {
    router.go(-1)
  } else {
    router.push('/')
  }
}
</script>

<template>
  <button
    class="group inline-flex items-center gap-2 font-body text-sm text-ink-400 hover:text-ink-800 transition-colors duration-200 mb-8"
    @click="goBack(to)"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
      fill="none" viewBox="0 0 24 24" stroke="currentColor"
    >
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
    <span>{{ label }}</span>
  </button>
</template>