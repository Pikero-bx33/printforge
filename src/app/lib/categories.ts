import { Category } from "@/app/types/category"
import { getDBConnection } from '@/app/lib/db'


export async function getCategories(): Promise<Category[]> {
  const db = await getDBConnection()

  try {
    return await db.all("SELECT * FROM categories")
  } finally {
    await db.close()
  }
}


export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  const db = await getDBConnection()

  try {
    // Retourne la catégorie si elle existe,
    // sinon undefined
    return await db.get<Category>(
      "SELECT * FROM categories WHERE slug = ?",
      [slug]
    )
  } finally {
    await db.close()
  }
}

/* export function getDisplayNameFromSlug(slug: string): string {
  const category = getCategoryBySlug(slug)
  return category.displayName
}  */