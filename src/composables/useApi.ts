import axios from 'axios'
import type { Post, ApiParams } from '@/types'

const api = axios.create({
  baseURL: 'https://api.oluwasetemi.dev',
})


function generateExcerpt(text: string): string {
  if (!text) return ''
  const words = text.split(' ').slice(0, 20).join(' ')
  return words + (text.split(' ').length > 20 ? '...' : '')
}

function generateReadTime(text: string): number {
  if (!text) return 1
  return Math.ceil(text.split(' ').length / 200) + 1
}

function enrichPost(post: Post, index: number): Post {  
  const rawPost = post as Record<string, unknown>
  const bodyText =
    (rawPost.body as string) ||
    (rawPost.content as string) ||
    (rawPost.description as string) ||
    ''

  return {
    ...post,
    body: bodyText,    
    catogory:post.category ?? "Unrecognised",
    excerpt: post.excerpt ?? generateExcerpt(bodyText), 
    readTime: post.readTime ?? generateReadTime(bodyText),
    createdAt: post.createdAt ?? new Date(Date.now() - index * 86400000 * 3).toISOString(),
  }
}

export async function fetchPosts(params?: ApiParams): Promise<Post[]> {
  const { data } = await api.request({
    method: 'GET',
    url: '/posts',
    params: {
      all: params?.all ?? 'false',
      page: params?.page ?? '1',
      limit: 2,
      category: params?.category ?? '',
      status: params?.status ?? 'DRAFT',
      search: params?.search ?? '',
      sort: params?.sort ?? 'DESC',
    },    
  })    
  const posts: Post[] = Array.isArray(data) ? data : data.data ?? data.posts ?? []
  return posts.map((post, i) => enrichPost(post, i))
}

export async function fetchPost(id: string): Promise<Post> {
  const { data } = await api.get(`/posts/${id}`)
  

  const post: Post = data.data ?? data
  return enrichPost(post, 0)
}