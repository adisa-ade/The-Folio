<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
const year = new Date().getFullYear()

const links = [
  { label: 'Home', to: '/' },
] as const
</script>

<template>
  <footer class="border-t border-ink-100 py-10 px-6">
    <div class="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <!-- Brand -->
      <button
        class="group flex items-center gap-2.5 cursor-pointer"
        @click="router.push('/')"
      >
        <div
          class="w-6 h-6 bg-ink-800 rounded-sm flex items-center justify-center group-hover:bg-accent transition-colors"
        >
          <span class="text-cream-50 font-display font-bold text-xs italic">F</span>
        </div>
        <span class="font-display text-sm font-semibold text-ink-600 tracking-tight">
          The Folio
        </span>
      </button>

      <!-- Links -->
      <nav class="flex items-center gap-5">
        <button
          v-for="link in links"
          :key="link.to"
          class="font-body text-xs text-ink-400 hover:text-ink-700 transition-colors"
          @click="router.push(link.to)"
        >
          {{ link.label }}
        </button>
      </nav>

      <!-- Copyright -->
      <p class="font-mono text-xs text-ink-300">
        &copy; {{ year }} The Folio
      </p>
    </div>
  </footer>
</template>
