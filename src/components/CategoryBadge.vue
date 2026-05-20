<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    category: string    
    variant?: 'pill' | 'tag'    
    clickable?: boolean    
    active?: boolean
  }>(),
  { variant: 'pill', clickable: false, active: false },
)

const emit = defineEmits<{
  (e: 'select', category: string): void
}>()

const classes = computed(() => {
  const base =
    'inline-flex items-center font-mono font-medium transition-colors duration-200 select-none'

  const size =
    props.variant === 'tag'
      ? 'text-[11px] px-2 py-0.5 rounded gap-1'
      : 'text-xs px-2.5 py-0.5 rounded-full gap-1.5'

  const color = props.active
    ? 'bg-accent text-cream-50'
    : 'bg-ink-100 text-ink-600 hover:bg-ink-200'

  const cursor = props.clickable ? 'cursor-pointer' : 'cursor-default'

  return [base, size, color, cursor].join(' ')
})

function handleClick() {
  if (props.clickable) emit('select', props.category)
}
</script>

<template>
  <span :class="classes" @click="handleClick">
    <span
      v-if="variant === 'tag'"
      class="w-1.5 h-1.5 rounded-full"
      :class="active ? 'bg-cream-200' : 'bg-accent'"
      aria-hidden="true"
    />
    {{ category }}
  </span>
</template>
