import type { SortOption } from "@/app/types/models"

type QueryParams = {
  query?: string
  sort?: string
  page?: string
}

export function getQueryParams({
  query,
  sort,
  page,
}: QueryParams) {
  // ----- PAGE -----

  const rawPage = page
  const parsedPage = Number(rawPage)

  const currentPage =
    rawPage === undefined
      ? 1
      : !Number.isInteger(parsedPage) || parsedPage < 1
        ? 0
        : parsedPage

  // ----- SORT -----

  // Normalise la valeur provenant de l'URL
  const rawSort = sort?.toLowerCase()

  // Pas de sort dans l'URL → ""
  // sort valide → on le conserve
  // sort invalide → null
  const normalizedSort: SortOption =
    rawSort === undefined
      ? ""
      : rawSort === "alpha" ||
        rawSort === "popular" ||
        rawSort === "recent"
        ? rawSort
        : null

  return {
    query,
    sort: normalizedSort,
    currentPage,
  }
}