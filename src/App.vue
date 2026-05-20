<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import ErrorBoundary from './components/ErrorBoundary.vue'
import PageLoader from './components/PageLoader.vue'
</script>

<template>
  <div class="bg-cream-50 min-h-screen font-body text-ink-800">
    <AppHeader />

    <!-- Global Error Boundary wrapping the whole app -->
    <ErrorBoundary
      fallback-title="Application Error"
      fallback-message="An unexpected error occurred in the application."
    >
      <!-- Suspense for async/lazy-loaded route components -->
      <Suspense>
        <template #default>
          <RouterView v-slot="{ Component, route }">
            <Transition name="page" mode="out-in">
              <component :is="Component" :key="route.path" />
            </Transition>
          </RouterView>
        </template>

        <!-- Fallback shown while lazy-loaded chunks are loading -->
        <template #fallback>
          <PageLoader message="Loading page…" />
        </template>
      </Suspense>
    </ErrorBoundary>
  </div>
</template>
