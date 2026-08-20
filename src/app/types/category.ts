export type Category = {
  name: string
  slug: string
}

export type CategoriesData = {
  categories: Category[]
}

export type CategoryPageProps = {
  params: Promise<{
    categorySlug: string
  }>
  searchParams: Promise<{
    sort?: string
    query?: string
    page?: string
  }>
}