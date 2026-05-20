import { ref, computed } from 'vue'
import type { FilterState } from '@/types/extended'
import type { ApiParams } from '@/types'

export function useFilter() {
  const category = ref('')
  const search = ref('')
  const sort = ref<'ASC' | 'DESC'>('DESC')
  const status = ref<'DRAFT' | 'PUBLISHED' | ''>('')

  const availableCategories = ref<string[]>([])

  function setCategories(posts: { category?: string }[]) {
    const unique = [...new Set(posts.map((p) => p.category).filter(Boolean))] as string[]
    availableCategories.value = unique.sort()
  }

  const state = computed<FilterState>(() => ({
    category: category.value,
    search: search.value,
    sort: sort.value,
    status: status.value,
  }))
  
  const asApiParams = computed<ApiParams>(() => ({
    category: category.value,
    search: search.value,
    sort: sort.value,
    status: status.value || 'DRAFT',
    all: 'false',
  }))

  const isActive = computed(
    () => !!category.value || !!search.value || sort.value !== 'DESC' || !!status.value,
  )

  function setCategory(value: string) {
    category.value = value
  }

  function setSearch(value: string) {
    search.value = value
  }

  function toggleSort() {
    sort.value = sort.value === 'DESC' ? 'ASC' : 'DESC'
  }

  function setStatus(value: 'DRAFT' | 'PUBLISHED' | '') {
    status.value = value
  }

  function reset() {
    category.value = ''
    search.value = ''
    sort.value = 'DESC'
    status.value = ''
  }

  return {
    category,                                                   
    search,
    sort,
    status,
    state,
    asApiParams,
    isActive,
    setCategory,
    setSearch,
    toggleSort,
    setStatus,
    reset,
    availableCategories,
    setCategories
  }
}
