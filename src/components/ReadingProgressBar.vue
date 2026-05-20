<script setup lang="ts">
import { useScrollProgress } from '@/composables/useScrollProgress'

const { progress } = useScrollProgress()
</script>

<template>  
  <div
    class="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-ink-100 pointer-events-none"
    aria-hidden="true"
  >
    <div
      class="h-full bg-gradient-to-r from-accent to-accent-light transition-[width] duration-75 ease-linear"
      :style="{ width: `${progress}%` }"
    />
  </div>
</template>
