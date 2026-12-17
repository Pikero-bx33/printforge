import { getDatabase } from "../db"
import { seedModels } from "./seed_models"
import { seedCategories } from "./seed_categories"

async function seed() {
  const db = await getDatabase()
  await seedCategories(db)
  await seedModels(db)

  console.log("🌱 Database seeded successfully")
}

seed().catch(console.error)