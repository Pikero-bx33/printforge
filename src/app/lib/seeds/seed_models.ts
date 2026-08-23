import { db } from "@/app/lib/db";
import models from "@/app/lib/data/models.json";

export async function seedModels() {
  for (const model of models) {
    await db.execute({
      sql: `
        INSERT INTO models (
          id,
          name,
          description,
          likes,
          image,
          category,
          dateAdded
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      args: [
        model.id,
        model.name,
        model.description,
        model.likes,
        model.image,
        model.category,
        model.dateAdded,
      ],
    });
  }
}