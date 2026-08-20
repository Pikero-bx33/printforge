"use client"

import Form from "next/form"
import type { TransitionStartFunction } from 'react'
import { usePathname, useRouter, useSearchParams } from "next/navigation"

type SearchFormProps = {
  query?: string
  startTransition: TransitionStartFunction
}

export default function SearchForm({ query, startTransition }: SearchFormProps) {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  function handleSearch(formData: FormData) {
    // Récupère la valeur saisie dans le formulaire
    const queryValue = formData.get("query")?.toString().trim() || ""

    // Copie des paramètres actuels
    const urlSearchParams = new URLSearchParams(
      searchParams.toString()
    )

    if (queryValue) {
      // Ajoute ou met à jour le paramètre "query"
      urlSearchParams.set("query", queryValue)
    } else {
      // Si le champ est vide, supprime le paramètre de recherche
      urlSearchParams.delete("query")
    }

    const url = queryValue
      ? `${pathname}?query=${encodeURIComponent(queryValue)}`
      : pathname

    // Lance une navigation "non urgente"
    // React garde l'UI responsive pendant que Next recharge les données
    startTransition(() => {
      router.push(url)
    })
  }

  return (
    <Form action={handleSearch} >
      <input
        type="search"
        id="query"
        name="query"
        defaultValue={query}
        autoComplete="off"
        placeholder="e.g Dragon"
        className="w-full py-3 pl-5  pr-5 text-sm placeholder-gray-500 bg-white border border-print-gray rounded-full focus:border-print-gray focus:outline-none focus:ring-0 md:text-base"
      />
    </Form>
  )
}

/* 
isPending = true
↓
ModelsPage récupère query
↓
getModels({ query })
↓
requête SQL
↓
nouveaux modèles
↓
isPending = false
*/

/* 

// ⭐ Concept Next.js
// L'URL est la source de vérité.
// On modifie simplement les searchParams.
// Next.js relance automatiquement le Server Component
// avec les nouveaux paramètres.
// */