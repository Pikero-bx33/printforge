"use client"

import ModelsGrid from "@/app/components/ModelsGrid"
import SearchForm from "@/app/components/SearchForm"
import { useTransition } from 'react'
import { ModelsBrowserProps } from "@/app/types/models"
import PaginationControls from "@/app/components/PaginationControls"


export default function ModelsBrowser({ query, models, categoryName, totalPages, currentPage }: ModelsBrowserProps) {

  const [isPending, startTransition] = useTransition()

  return (
    <div>
      <SearchForm
        query={query}
        startTransition={startTransition}
      />
      <ModelsGrid
        isPending={isPending}
        models={models}
        query={query}
        categoryName={categoryName}
        startTransition={startTransition}
        currentPage={currentPage}
        totalPages={totalPages}
      />
      {totalPages > 1 && (
        <PaginationControls
          totalPages={totalPages}
          currentPage={currentPage}
        />
      )}
    </div>
  )
}