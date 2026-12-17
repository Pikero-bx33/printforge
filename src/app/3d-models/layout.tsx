import type { ReactNode } from "react"
import CategoryNavBar from "@/app/components/CategoryNavBar"

type ModelsLayoutProps = {
  children: ReactNode
}

export default function ModelsLayout({ children }: ModelsLayoutProps) {
  return (
    <div className="relative flex flex-col min-h-screen md:flex-row">
      <CategoryNavBar />

      <main className="flex-1 p-4 md:ml-64">
        {children}
        <footer className="mx-auto mt-8 max-w-6xl px-4 pb-4 text-sm text-gray-600">
          <a href="/img/models/credits.html" className="underline underline-offset-2">Image credits</a>
        </footer>
      </main>
    </div>
  )
}


/* RootLayout
│
├── Header
│
└── ModelsLayout
    │
    ├── CategoryNavBar
    │
    └── ModelsPage
         │
         ├── SearchForm
         └── ModelsGrid
              │
              └── SortControls
                   │
                   ├── SortButton (A-Z)
                   ├── SortButton (Popular)
                   └── SortButton (Recent) */