import { getCategoryBySlug } from "@/app/lib/categories"
import { getModels, getModelCount } from "@/app/lib/models"
import type { CategoryPageProps } from "@/app/types/category"
import ModelsBrowser from "@/app/components/ModelsBrowser"
import { notFound, redirect } from "next/navigation"
import { MODELS_PER_PAGE } from "@/app/lib/constants"
import { getQueryParams } from "@/app/lib/utils"

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { categorySlug } = await params

  // Récupère les paramètres de l'URL (?query, ?sort, ?page)
  const searchQueryParams = await searchParams

  const {
    query,
    sort,
    currentPage,
  } = getQueryParams(searchQueryParams)

  // Récupère les informations de la catégorie
  const category = await getCategoryBySlug(categorySlug)

  // La catégorie elle-même n'existe pas → 404
  if (!category) {
    notFound()
  }

  // Compte tous les modèles correspondant à la catégorie
  // et éventuellement à la recherche.
  const totalModels = await getModelCount({
    categorySlug,
    query,
  })

  // Calcule le nombre total de pages disponibles.
  const totalPages = Math.ceil(
    totalModels / MODELS_PER_PAGE
  )

  // Paramètres d'URL invalides → retour à la catégorie
  if (
    sort === null ||
    currentPage < 1 ||
    (totalPages > 0 && currentPage > totalPages)
  ) {
    redirect(`/3d-models/categories/${categorySlug}`)
  }

  // La page est valide : récupère uniquement
  // les modèles nécessaires à la page courante.
  const models = await getModels({
    categorySlug,
    query,
    sort,
    page: currentPage,
    modelsPerPage: MODELS_PER_PAGE,
  })

  return (
    <ModelsBrowser
      models={models}
      query={query}
      categoryName={category.name}
      currentPage={currentPage}
      totalPages={totalPages}
    />
  )
}