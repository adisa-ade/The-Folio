<script setup lang="ts">
defineProps<{ count?: number }>()
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div
      v-for="i in (count ?? 6)"
      :key="i"
      class="bg-cream-50 border border-ink-100 rounded-xl overflow-hidden p-6 sm:p-8"
    >
      <div class="flex items-center gap-3 mb-4">
        <div class="h-5 w-20 rounded-full shimmer-bg" />
        <div class="h-3 w-24 rounded shimmer-bg" />
      </div>
      <div class="space-y-2 mb-3">
        <div class="h-6 w-full rounded shimmer-bg" />
        <div class="h-6 w-4/5 rounded shimmer-bg" />
      </div>
      <div class="space-y-2 mb-6">
        <div class="h-4 w-full rounded shimmer-bg" />
        <div class="h-4 w-full rounded shimmer-bg" />
        <div class="h-4 w-2/3 rounded shimmer-bg" />
      </div>
      <div class="h-4 w-24 rounded shimmer-bg" />
    </div>
  </div>
</template>