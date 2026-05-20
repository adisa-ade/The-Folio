<script setup lang="ts">
</script>

<template>
  <div class="pt-28 pb-24 px-6 max-w-3xl mx-auto animate-fade-in">

    <div class="h-4 w-28 rounded shimmer-bg mb-8" />


    <div class="flex items-center gap-3 mb-6">
      <div class="h-6 w-24 rounded-full shimmer-bg" />
      <div class="h-3 w-3 rounded-full shimmer-bg" />
      <div class="h-4 w-32 rounded shimmer-bg" />
      <div class="h-4 w-20 rounded shimmer-bg" />
    </div>


    <div class="space-y-3 mb-8">
      <div class="h-10 w-full rounded shimmer-bg" />
      <div class="h-10 w-11/12 rounded shimmer-bg" />
      <div class="h-10 w-2/3 rounded shimmer-bg" />
    </div>


    <div class="h-px w-full shimmer-bg mb-10" />


    <div class="border-l-2 border-ink-100 pl-5 mb-8 space-y-2">
      <div class="h-5 w-full rounded shimmer-bg" />
      <div class="h-5 w-full rounded shimmer-bg" />
      <div class="h-5 w-4/5 rounded shimmer-bg" />
    </div>


    <div v-for="block in 3" :key="block" class="mb-8 space-y-2">
      <div class="h-4 w-full rounded shimmer-bg" />
      <div class="h-4 w-full rounded shimmer-bg" />
      <div class="h-4 w-full rounded shimmer-bg" />
      <div class="h-4 w-3/4 rounded shimmer-bg" />
    </div>


    <div class="my-10 py-6 px-6 bg-cream-100 rounded-r-lg border-l-4 border-ink-100 space-y-2">
      <div class="h-5 w-full rounded shimmer-bg" />
      <div class="h-5 w-5/6 rounded shimmer-bg" />
      <div class="h-3 w-24 rounded shimmer-bg mt-3" />
    </div>


    <div class="mt-14 pt-8 border-t border-ink-100 flex items-center justify-between">
      <div class="h-4 w-36 rounded shimmer-bg" />
      <div class="h-4 w-32 rounded shimmer-bg" />
    </div>
  </div>
</template>
