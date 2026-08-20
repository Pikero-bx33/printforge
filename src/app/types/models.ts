
import type { TransitionStartFunction } from "react"

export type Model = {
  id: number
  name: string
  description: string
  likes: number
  image: string
  category: string
  dateAdded: string
}

export type ModelCardProps = {
  model: Model
}

export type ModelDetailPageProps = {
  params: Promise<{
    id: string
  }>
}

export type ModelsBrowserProps = {
  query?: string
  models: Model[]
  categoryName?: string
  totalPages: number
  currentPage: number
}

export type ModelsGridProps = {
  models: Model[]
  query?: string | undefined
  categoryName?: string | undefined
  isPending: boolean
  startTransition: TransitionStartFunction
  currentPage: number
  totalPages: number
}

export type SortControlsProps = {
  startTransition: TransitionStartFunction
}

export type SortButtonProps = {
  children: React.ReactNode
  sort: string
  startTransition: TransitionStartFunction
}

export type SortOption =
  | ""
  | "alpha"
  | "popular"
  | "recent"
  | null

export type GetModelsParams = {
  categorySlug?: string
  query?: string
  sort?: SortOption
  page?: number
  modelsPerPage?: number
}

export type GetModelCountParams = {
  categorySlug?: string
  query?: string
}

export type ModelsPageProps = {
  searchParams: Promise<{
    query?: string
    sort?: string
    page?: string
  }>
}
