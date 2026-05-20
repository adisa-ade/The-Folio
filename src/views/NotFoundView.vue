<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-6">
    <div class="text-center max-w-lg opacity-0 animate-fade-up">
      <!-- Large 404 display -->
      <div class="relative mb-8 select-none">
        <span
          class="font-display text-[160px] sm:text-[200px] font-bold leading-none text-ink-100 block"
          aria-hidden="true"
        >
          404
        </span>
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="text-center">
            <div class="w-16 h-16 rounded-full bg-cream-200 border-2 border-ink-200 flex items-center justify-center mx-auto mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 text-ink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Message -->
      <h1 class="font-display text-3xl font-bold text-ink-700 mb-3">
        Page not found
      </h1>
      <p class="font-body text-ink-400 leading-relaxed mb-2">
        The story you're looking for has wandered off or never existed.
      </p>
      <p class="font-mono text-xs text-ink-300 mb-10">
        {{ $route.fullPath }}
      </p>

      <!-- Actions -->
      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          class="px-6 py-3 bg-ink-800 text-cream-50 font-body text-sm font-medium rounded-full hover:bg-accent transition-colors duration-200"
          @click="router.push('/')"
        >
          Back to home
        </button>
        <button
          class="px-6 py-3 border border-ink-200 text-ink-600 font-body text-sm font-medium rounded-full hover:border-ink-400 hover:text-ink-800 transition-colors duration-200"
          @click="router.go(-1)"
        >
          Previous page
        </button>
      </div>

      <!-- Decorative dots -->
      <div class="flex justify-center gap-2 mt-16 opacity-30">
        <span class="w-1.5 h-1.5 rounded-full bg-ink-400" />
        <span class="w-1.5 h-1.5 rounded-full bg-accent" />
        <span class="w-1.5 h-1.5 rounded-full bg-ink-400" />
      </div>
    </div>
  </div>
</template>
