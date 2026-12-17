import type { Client } from "@libsql/client";
import categories from "@/app/lib/data/categories.json";

export async function seedCategories(db: Client) {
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