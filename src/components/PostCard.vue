<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Post } from '../types'

const props = defineProps<{
  post: Post
  index?: number
}>()

const router = useRouter()

const staggerClass = computed(() => {
  const n = (props.index ?? 0) + 1
  return `stagger-${Math.min(n, 10)}`
})

const formattedDate = computed(() => {
  if (!props.post.createdAt) return ''
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  }).format(new Date(props.post.createdAt))
})

function navigate() {
  router.push({ name: 'post-detail', params: { id: String(props.post.id) } })
}
</script>

<template>
  <article
    class="group relative bg-cream-50 border border-ink-100 rounded-xl overflow-hidden hover-lift cursor-pointer opacity-0 animate-fade-up"
    :class="staggerClass"
    @click="navigate"
  >
    <div class="h-1 w-full bg-gradient-to-r from-accent to-accent-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

    <div class="p-6 sm:p-8">
      <div class="flex items-center gap-3 mb-4">
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-ink-100 text-ink-600">
          {{ post.category }}
        </span>
        <span class="text-ink-300 text-xs">·</span>
        <span class="text-xs font-body text-ink-400">{{ formattedDate }}</span>
        <span class="text-ink-300 text-xs">·</span>
        <span class="text-xs font-body text-ink-400">{{ post.readTime }} min read</span>
      </div>

      <h2 class="font-display text-xl sm:text-2xl font-semibold text-ink-800 leading-snug mb-3 group-hover:text-accent transition-colors duration-200">
        {{ post.title }}
      </h2>

      <p class="font-body text-ink-500 text-sm leading-relaxed mb-6 line-clamp-3">
        {{ post.excerpt }}
      </p>

      <div class="flex items-center gap-2 text-accent font-body text-sm font-medium">
        <span>Read article</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>

    <div class="absolute top-4 right-4 font-mono text-xs text-ink-200 group-hover:text-ink-300 transition-colors">
      #{{ String(post.id).padStart(3, '0') }}
    </div>
  </article>
</template>