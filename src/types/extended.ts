export type { Post, PostsResponse, ApiParams } from './index'

export interface Author {
  id: number
  name: string
  username: string
  email: string
  avatar?: string
  bio?: string
}

export interface Tag {
  slug: string
  label: string
}

export interface PaginationState {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PaginationParams {
  page: number
  limit: number
}

export interface FilterState {
  category: string
  search: string
  sort: 'ASC' | 'DESC'
  status: 'DRAFT' | 'PUBLISHED' | ''
}

export interface RouteMeta {
  title?: string
  requiresAuth?: boolean
  transition?: string
}

export interface AsyncState<T> {
  data: T | null
  loading: boolean
  error: string | null
}

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface Toast {
  id: string
  type: ToastType
  message: string
  duration?: number
}
