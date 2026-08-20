import ModelCard from "@/app/components/ModelCard"
import type { ModelsGridProps } from "@/app/types/models"
import SortControls from "@/app/components/SortControls"
import LoadingUI from "@/app/components/LoadingUI"
import NotFoundUI from "@/app/components/NotFoundUI"

export default function ModelsGrid({ isPending, models, query, categoryName, startTransition }: ModelsGridProps) {

  let title = "3D Models"
  if (categoryName) title = categoryName
  if (query) title = `Search results for "${query}"`
  if (categoryName && query) title = `Search results for "${query}" in ${categoryName}`

  /*  Equivalent Ternaire:
  const title = query
    ? categoryName
      ? `Search results for "${query}" in ${categoryName}`
      : `Search results for "${query}"`
    : categoryName
      ? `${categoryName} Models`
      : "3D Models"
  */

  // 1. Affiche le chargement pendant la transition
  if (isPending) {
    return (
      <LoadingUI>
        Loading models...
      </LoadingUI>
    )
  }

  // 2. Affiche une UI dédiée lorsqu'aucun modèle ne correspond
  if (models.length === 0) {
    return (
      <NotFoundUI
        title="No Models Found"
        subtitle={
          query
            ? `No models match your search for "${query}".`
            : `No models have been added to the "${categoryName}" category yet.`
        }
        linkText="See all models"
        linkHref="/3d-models"
      />
    )
  }

  return (
    <div className="container px-4 py-8 mx-auto">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-4xl font-bold ">
          {title}
        </h1>

        <div className="mb-8">
          <SortControls startTransition={startTransition} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {models.map((model) => (
          <ModelCard
            key={model.id}
            model={model} />
        ))}
      </div>
    </div>
  )
}
