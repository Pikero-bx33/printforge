import type { ReactNode } from "react"

type ModelsLoadingProps = {
  children: ReactNode
}

export default function LoadingUI({ children }: ModelsLoadingProps) {
  return (
    <main className="flex flex-col items-center justify-center py-20">
      <div className="w-12 h-12 border-4 border-orange-400 border-t-transparent rounded-full animate-spin" />

      <h1 className="mt-6 text-2xl font-bold text-orange-400">
        {children}
      </h1>
    </main>
  )
}