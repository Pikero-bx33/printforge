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