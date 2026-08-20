import NavLink from "@/app/components/NavLink"
import { getCategories } from "@/app/lib/categories"

export default async function CategoryNavBar() {
  const categories = await getCategories()

  const navElements = categories.map(category => (
    <NavLink
      href={`/3d-models/categories/${category.slug}`}
      key={category.slug}
    >
      {category.name}
    </NavLink>

  ))

  return (
    <aside className="sticky top-0 z-10 w-full border-b border-gray-200 bg-white md:fixed md:top-1/2 md:w-64 md:-translate-y-1/2 md:border-none">
      <div className="relative">
        <nav
          aria-label="Model categories"
          className="w-full overflow-x-auto md:overflow-visible"
        >
          <ul className="flex space-x-4 whitespace-nowrap px-4 py-3 md:flex-col md:space-x-0 md:space-y-3 md:p-0 md:ml-8">

            <NavLink
              href="/3d-models"
            >
              All
            </NavLink>


            {navElements}
          </ul>
        </nav>

        <div className="pointer-events-none absolute top-0 right-0 h-full w-8 bg-linear-to-l from-white to-transparent md:hidden" />
      </div>
    </aside>
  )
}