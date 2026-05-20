export type PostCategory =
  | 'Technology'
  | 'Design'
  | 'Culture'
  | 'Science'
  | 'Travel'
  | 'Food'
  | 'Art'
  | 'Music'
  | string 

export type PostStatus = 'DRAFT' | 'PUBLISHED' | string

export interface Post {
  id: number | string
  title: string
  body: string
  userId?: number
  excerpt?: string
  category?: string
  status?: string
  createdAt?: string
  readTime?: number
}

export interface PostsResponse {
  data: Post[]
  total: number
  page: number
  limit: number
}

export interface ApiParams {
  all?: string
  page?: string
  limit?: string
  category?: string
  status?: string
  search?: string
  sort?: string
}