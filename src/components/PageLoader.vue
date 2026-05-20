<script setup lang="ts">
defineProps<{ message?: string }>()
</script>

<template>
  <div class="min-h-screen flex items-center justify-center">
    <div class="text-center">
      <div class="relative w-12 h-12 mx-auto mb-4">
        <div class="absolute inset-0 rounded-sm bg-ink-800 animate-ping opacity-20" />
        <div class="relative w-12 h-12 bg-ink-800 rounded-sm flex items-center justify-center">
          <span class="text-cream-50 font-display font-bold text-lg italic">F</span>
        </div>
      </div>
      <p class="font-body text-sm text-ink-400 animate-pulse">
        {{ message ?? 'Loading…' }}
      </p>
    </div>
  </div>
</template>