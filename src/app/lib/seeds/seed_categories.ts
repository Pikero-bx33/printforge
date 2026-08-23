import { db } from "@/app/lib/db";
import categories from "@/app/lib/data/categories.json";

export async function seedCategories() {
  for (const category of categories) {
    await db.execute({
      sql: `
        INSERT INTO categories (name, slug)
        VALUES (?, ?)
      `,
      args: [category.name, category.slug],
    });
  }
}