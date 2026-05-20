<script setup lang="ts">
import { onMounted } from 'vue'
import { usePosts } from '../composables/usePosts'
import { useFilter } from '../composables/useFilter'
import PostCard from '../components/PostCard.vue'
import PostCardSkeleton from '../components/PostCardSkeleton.vue'
import ErrorBoundary from '../components/ErrorBoundary.vue'

const { posts, loading, error, loadPosts } = usePosts()
const { setCategories } = useFilter()
onMounted(async () => {
  await loadPosts()  
  setCategories(posts.value)
})
</script>

<template>
  <div class="min-h-screen">
    <!-- Hero section -->
    <section class="pt-32 pb-16 px-6 max-w-6xl mx-auto">
      <div class="max-w-2xl opacity-0 animate-fade-up stagger-1">
        <div class="flex items-center gap-2 mb-4">
          <span class="h-px w-8 bg-accent" />
          <span class="font-mono text-xs text-accent tracking-widest uppercase">Editorial</span>
        </div>
        <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-ink-800 leading-[1.05] tracking-tight text-balance mb-6">
          Stories worth<br />
          <em class="text-accent not-italic">reading.</em>
        </h1>
        <p class="font-body text-lg text-ink-500 leading-relaxed max-w-xl">
          A curated collection of ideas, perspectives, and narratives from writers exploring the edges of technology, design, and culture.
        </p>
      </div>
    </section>

    <!-- Divider -->
    <div class="max-w-6xl mx-auto px-6 mb-12">
      <div class="border-t border-ink-100 flex items-center gap-4 pt-4">
        <span class="font-mono text-xs text-ink-300 uppercase tracking-widest">Latest posts</span>
        <div class="flex-1 border-t border-dashed border-ink-100" />
        <span v-if="!loading && posts.length" class="font-mono text-xs text-ink-300">
          {{ posts.length }} articles
        </span>
      </div>
    </div>

    <!-- Content -->
    <main class="max-w-6xl mx-auto px-6 pb-24">
      <ErrorBoundary fallback-title="Failed to load posts" fallback-message="We couldn't retrieve the blog posts. Please try again later.">
        <!-- Skeleton loader -->
        <PostCardSkeleton v-if="loading" :count="6" />

        <!-- Error state -->
        <div v-else-if="error" class="text-center py-20">
          <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h3 class="font-display text-xl text-ink-700 mb-2">Unable to load posts</h3>
          <p class="font-body text-ink-400 text-sm mb-6">{{ error }}</p>
          <button
            class="px-6 py-2.5 bg-ink-800 text-cream-50 font-body text-sm rounded-full hover:bg-accent transition-colors"
            @click="loadPosts"
          >
            Retry
          </button>
        </div>

        <!-- Posts grid -->
        <div v-else-if="posts.length" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PostCard
            v-for="(post, index) in posts"
            :key="post.id"
            :post="post"
            :index="index"
          />
        </div>

        <!-- Empty state -->
        <div v-else class="text-center py-20">
          <p class="font-display text-2xl text-ink-300 italic">No stories yet.</p>
        </div>
      </ErrorBoundary>
    </main>

    <!-- Footer -->
    <footer class="border-t border-ink-100 py-8 px-6 text-center">
      <p class="font-body text-xs text-ink-300">
        The Folio &mdash; {{ new Date().getFullYear() }}
      </p>
    </footer>
  </div>
</template>
