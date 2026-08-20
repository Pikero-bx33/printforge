import { getModels, getModelCount } from "@/app/lib/models"
import type { ModelsPageProps } from "@/app/types/models"
import ModelsBrowser from "@/app/components/ModelsBrowser"
import { MODELS_PER_PAGE } from '@/app/lib/constants'
import { getQueryParams } from "@/app/lib/utils"
import { redirect } from "next/navigation"

export default async function ModelsPage({ searchParams }: ModelsPageProps) {
  const params = await searchParams

  const { query, sort, currentPage } = getQueryParams(params)

  const models = await getModels({ query, sort, page: currentPage, modelsPerPage: MODELS_PER_PAGE })

  const totalModels = await getModelCount({ query })

  const totalPages = Math.ceil(
    totalModels / MODELS_PER_PAGE
  )

  // Empêche l'accès aux pages inexistantes et gère sort
  if (
    currentPage < 1 ||
    (totalPages > 0 && currentPage > totalPages) ||
    sort === null
  ) {
    redirect("/3d-models")
  }

  return (
    <ModelsBrowser query={query} models={models} totalPages={totalPages} currentPage={currentPage} />
  )
}

/* 
Saisie : tool
↓
soumission du formulaire
↓
URL : /3d-models?query=tool
↓
await searchParams
↓
query = "tool"
↓
filteredModels contient seulement les correspondances
 */


/* 
ModelsPage
├── récupère searchParams
├── charge et filtre les modèles
│
├── SearchForm
│   └── gère l’affichage du formulaire
│
└── ModelsGrid
    └── affiche les résultats
*/

/* 
URL
↓
?page=3

↓

ModelsPage

↓

getModels(...)
↓

4 modèles

↓

getModelCount(...)
↓

52 modèles

↓

totalPages = 13

↓

ModelsBrowser

↓

ModelsGrid

↓

PaginationControls

↓

1 2 3 4 ... 13

*/

/* 
interaction utilisateur
↓
modification de l’URL
↓
Next relance ModelsPage
↓
ModelsPage relit les params
↓
requêtes SQL
↓
nouvelles données
↓
props redescendent
↓
les composants concernés se re-render
*/