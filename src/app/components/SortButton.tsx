"use client"

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import type { SortButtonProps } from "@/app/types/models"


export default function SortButton({ children, sort, startTransition }: SortButtonProps) {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  const isActive = searchParams.get("sort") === sort

  function handleSort() {
    // Copie les paramètres actuels pour conserver query, etc.
    const urlSearchParams = new URLSearchParams(
      searchParams.toString()
    )

    // Met à jour le tri sélectionné
    urlSearchParams.set("sort", sort)

    // Un nouveau tri repart toujours de la première page
    urlSearchParams.delete("page")

    // Reconstruit l'URL avec les paramètres restants
    const url = `${pathname}?${urlSearchParams.toString()}`

    startTransition(() => {
      router.push(url)
    })
  }

  return (
    <button
      onClick={handleSort}
      className={`whitespace-nowrap px-3 py-1.5 text-sm rounded-full border cursor-pointer ${isActive
          ? "text-white bg-orange-400 border-orange-400"
          : "border-gray-300 text-gray-700 hover:bg-gray-100"
        }`}
    >
      {children}
    </button>
  )
}

/* 
Utilisateurs
↓
Clique sur "Popular"
↓
SortButton
↓
router.push()
↓
URL
/3d-models?query=dragon&sort=popular
↓
Next.js détecte le changement d'URL
↓
ModelsPage est réexécutée
↓
searchParams
↓
query = "dragon"
sort = "popular"
↓
getModels({
    query,
    sort
})
↓
SQLite
↓
models
↓
ModelsGrid
↓
Nouvelle interface
*/

/* 
1. router.push(url) lance la navigation
2. React considère cette navigation comme une transition
3. isPending passe à true
4. ModelsBrowser se re-render
5. ModelsGrid reçoit isPending={true}
6. LoadingSpinner s’affiche
7. Next relance ModelsPage avec les nouveaux searchParams
8. ModelsPage appelle getModels()
9. SQLite exécute la requête
10. Les nouveaux models sont renvoyés
11. ModelsBrowser reçoit les nouvelles props
12. La transition se termine
13. isPending repasse à false
14. ModelsGrid affiche la nouvelle grille
*/