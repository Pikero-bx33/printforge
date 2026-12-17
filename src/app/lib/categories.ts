import { Category } from "@/app/types/category"
import { getDatabase } from "@/app/lib/db";


export async function getCategories(): Promise<Category[]> {
  const db = await getDatabase();
  const result = await db.execute(
    "SELECT * FROM categories"
  );

  return result.rows as unknown as Category[];
}


export async function getCategoryBySlug(
  slug: string
): Promise<Category | undefined> {
  const db = await getDatabase();
  const result = await db.execute({
    sql: "SELECT * FROM categories WHERE slug = ?",
    args: [slug],
  });

  return result.rows[0] as unknown as Category | undefined;
}

/* export function getDisplayNameFromSlug(slug: string): string {
  const category = getCategoryBySlug(slug)
  return category.displayName
}  */