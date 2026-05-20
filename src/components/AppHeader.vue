<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const scrolled = ref(false)

function handleScroll() {
  scrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="[
      scrolled
        ? 'bg-cream-50/95 backdrop-blur-md border-b border-ink-100/60 py-3'
        : 'bg-transparent py-5',
    ]"
  >
    <div class="max-w-6xl mx-auto px-6 flex items-center justify-between">
      <button class="group flex items-center gap-3 cursor-pointer" @click="router.push('/')">
        <div class="w-8 h-8 bg-ink-800 rounded-sm flex items-center justify-center transition-colors group-hover:bg-accent duration-300">
          <span class="text-cream-50 font-display font-bold text-sm italic">F</span>
        </div>
        <span class="font-display text-xl font-semibold text-ink-800 tracking-tight">The Folio</span>
      </button>

      <nav class="flex items-center gap-6">
        <button
          class="font-body text-sm text-ink-500 hover:text-ink-800 transition-colors duration-200"
          @click="router.push('/')"
        >
          Home
        </button>
        <span class="text-ink-200 text-xs">·</span>
        <span class="font-mono text-xs text-ink-300 hidden sm:inline">
          {{ new Date().getFullYear() }}
        </span>
      </nav>
    </div>
  </header>
</template>