import { seedModels } from "./seed_models"
import { seedCategories } from "./seed_categories"

async function seed() {
  await seedCategories()
  await seedModels()

  console.log("🌱 Database seeded successfully")
}

seed().catch(console.error)