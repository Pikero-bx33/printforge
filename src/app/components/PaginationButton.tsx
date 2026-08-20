"use client"

import type { ReactNode } from "react"
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

type PaginationButtonProps = {
  page: number
  isActive?: boolean
  children: ReactNode
}

export default function PaginationButton({ page, isActive, children }: PaginationButtonProps) {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  function handlePageChange() {
    // Copie les paramètres actuels : query, sort, etc.
    const urlSearchParams = new URLSearchParams(
      searchParams.toString()
    )

    // Modifie uniquement la page
    urlSearchParams.set("page", page.toString())

    const url = `${pathname}?${urlSearchParams.toString()}`

    router.push(url)
  }

  return (
    <button
      type="button"
      onClick={handlePageChange}
      className={`cursor-pointer rounded-md border px-3 py-1.5 text-sm ${isActive
        ? "border-orange-400 bg-orange-400 text-white"
        : "border-gray-300 text-gray-700 hover:bg-gray-100"
        }`}
    >
      {children}
    </button>
  )
}