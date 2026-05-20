import { ref, type Ref } from 'vue'
import { fetchPosts, fetchPost } from './useApi'
import type { Post } from '../types'

export function usePosts() {
  const posts: Ref<Post[]> = ref([])
  const loading = ref(false)
  const error: Ref<string | null> = ref(null)

  async function loadPosts() {
    loading.value = true
    error.value = null
    try {
      posts.value = await fetchPosts()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch posts'
    } finally {
      loading.value = false
    }
  }

  return { posts, loading, error, loadPosts }
}

export function usePost(id: string) {
  const post: Ref<Post | null> = ref(null)
  const loading = ref(false)
  const error: Ref<string | null> = ref(null)

  async function loadPost() {
    loading.value = true
    error.value = null
    try {
      post.value = await fetchPost(id)
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch post'
    } finally {
      loading.value = false
    }
  }

  return { post, loading, error, loadPost }
}