<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { usePost } from '@/composables/usePosts'
import BackButton from '@/components/BackButton.vue'
import ErrorBoundary from '@/components/ErrorBoundary.vue'

const props = defineProps<{
  id: string
}>()

const { post, loading, error, loadPost } = usePost(props.id)

onMounted(() => loadPost())

const formattedDate = computed(() => {
  if (!post.value?.createdAt) return ''
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(post.value.createdAt))
})

const fullContent = computed(() => {
  if (!post.value) return []
  const sentences = post.value.body.split('. ').filter(Boolean)
  const paragraphs: string[] = []
  for (let i = 0; i < sentences.length; i += 2) {
    paragraphs.push(sentences.slice(i, i + 2).join('. ') + '.')
  }
  while (paragraphs.length < 4) {
    paragraphs.push(post.value.body)
  }
  return paragraphs
})
</script>

<template>
  <div class="min-h-screen">
    <ErrorBoundary fallback-title="Failed to load post" fallback-message="This article couldn't be loaded.">
      <!-- Loading skeleton -->
      <div v-if="loading" class="pt-32 pb-24 px-6 max-w-3xl mx-auto">
        <div class="h-4 w-24 rounded shimmer-bg mb-8" />
        <div class="space-y-3 mb-8">
          <div class="h-10 w-full rounded shimmer-bg" />
          <div class="h-10 w-3/4 rounded shimmer-bg" />
        </div>
        <div class="flex gap-4 mb-12">
          <div class="h-4 w-24 rounded shimmer-bg" />
          <div class="h-4 w-20 rounded shimmer-bg" />
        </div>
        <div class="space-y-4">
          <div v-for="i in 6" :key="i" class="h-4 w-full rounded shimmer-bg" />
          <div class="h-4 w-2/3 rounded shimmer-bg" />
        </div>
      </div>

      <!-- Error state -->
      <div v-else-if="error" class="pt-40 pb-24 px-6 max-w-3xl mx-auto text-center">
        <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 class="font-display text-2xl text-ink-700 mb-2">Post not found</h2>
        <p class="font-body text-ink-400 text-sm mb-6">{{ error }}</p>
        <div class="flex justify-center gap-3">
          <button
            class="px-5 py-2.5 bg-ink-800 text-cream-50 font-body text-sm rounded-full hover:bg-accent transition-colors"
            @click="loadPost"
          >
            Try again
          </button>
          <button
            class="px-5 py-2.5 border border-ink-200 text-ink-600 font-body text-sm rounded-full hover:border-ink-400 transition-colors"
            @click="$router.push('/')"
          >
            Go home
          </button>
        </div>
      </div>

      <!-- Article -->
      <article v-else-if="post" class="pt-28 pb-24 px-6">
        <div class="max-w-3xl mx-auto">
          <!-- Back button -->
          <div class="opacity-0 animate-fade-up stagger-1">
            <BackButton label="All stories" to="/" />
          </div>

          <!-- Category + meta -->
          <div class="flex flex-wrap items-center gap-3 mb-6 opacity-0 animate-fade-up stagger-2">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-medium bg-accent/10 text-accent">
              {{ post.category }}
            </span>
            <span class="text-ink-300 text-xs">·</span>
            <time class="text-sm font-body text-ink-400">{{ formattedDate }}</time>
            <span class="text-ink-300 text-xs">·</span>
            <span class="text-sm font-body text-ink-400">{{ post.readTime }} min read</span>
          </div>

          <!-- Title -->
          <h1 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-800 leading-[1.1] tracking-tight mb-8 text-balance opacity-0 animate-fade-up stagger-3">
            {{ post.title }}
          </h1>

          <!-- Divider with post number -->
          <div class="flex items-center gap-4 mb-10 opacity-0 animate-fade-up stagger-4">
            <div class="flex-1 border-t border-ink-100" />
            <span class="font-mono text-xs text-ink-300">#{{ String(post.id).padStart(3, '0') }}</span>
            <div class="flex-1 border-t border-ink-100" />
          </div>

          <!-- Article body -->
          <div class="prose-content opacity-0 animate-fade-up stagger-5">
            <!-- Lead paragraph -->
            <p class="font-body text-xl text-ink-600 leading-relaxed mb-8 font-light border-l-2 border-accent pl-5">
              {{ post.excerpt }}
            </p>

            <!-- Full paragraphs -->
            <div
              v-for="(paragraph, i) in fullContent"
              :key="i"
              class="mb-6"
            >
              <h3
                v-if="i === 1"
                class="font-display text-xl font-semibold text-ink-700 mb-3"
              >
                The Deeper Narrative
              </h3>
              <h3
                v-if="i === 3"
                class="font-display text-xl font-semibold text-ink-700 mb-3"
              >
                What It Means
              </h3>
              <p class="font-body text-ink-600 leading-[1.85] text-base sm:text-[17px]">
                {{ paragraph }}
              </p>
            </div>

            <!-- Pull quote -->
            <blockquote class="my-10 py-6 px-6 bg-cream-100 border-l-4 border-accent rounded-r-lg">
              <p class="font-display text-xl italic text-ink-700 leading-relaxed">
                "{{ post.title.charAt(0).toUpperCase() + post.title.slice(1) }}"
              </p>
              <footer class="mt-3 font-mono text-xs text-ink-400">— The Folio Editorial</footer>
            </blockquote>

            <!-- Final paragraphs -->
            <p
              v-for="(paragraph, i) in fullContent.slice(0, 2)"
              :key="`end-${i}`"
              class="font-body text-ink-600 leading-[1.85] text-base sm:text-[17px] mb-6"
            >
              {{ paragraph }}
            </p>
          </div>

          <!-- Article footer -->
          <div class="mt-14 pt-8 border-t border-ink-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 opacity-0 animate-fade-up stagger-6">
            <div class="font-body text-sm text-ink-400">
              Post <span class="font-mono">#{{ String(post.id).padStart(3, '0') }}</span> in
              <span class="text-ink-600">{{ post.category }}</span>
            </div>
            <BackButton label="Back to all stories" to="/" />
          </div>
        </div>
      </article>
    </ErrorBoundary>
  </div>
</template>
