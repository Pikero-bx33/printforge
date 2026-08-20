import { getDBConnection } from '@/app/lib/db'
import type { Model, GetModelsParams, GetModelCountParams } from "@/app/types/models"


// getModels(filters + sort + pagination)
// → données de la page courante
export async function getModels({ categorySlug, query, sort, page = 1, modelsPerPage = 4 }: GetModelsParams = {}): Promise<Model[]> {
  const db = await getDBConnection()

  //await new Promise(resolve => setTimeout(resolve, 3000))

  let sql = "SELECT * FROM models"
  const conditions: string[] = []
  const placeholders: (string | number)[] = []

  if (categorySlug) {
    conditions.push("category = ?")
    placeholders.push(categorySlug)
  }

  if (query) {

    const normalizedSearch = query.trim().toLowerCase()
    const searchPattern = `%${normalizedSearch}%`

    conditions.push(
      "(LOWER(name) LIKE ? OR LOWER(description) LIKE ?)"
    )

    placeholders.push(searchPattern, searchPattern)
  }

  if (conditions.length > 0) {
    sql += ` WHERE ${conditions.join(" AND ")}`
  }

  if (sort === "alpha") {
    sql += " ORDER BY name ASC"
  } else if (sort === "popular") {
    sql += " ORDER BY likes DESC"
  } else if (sort === "recent") {
    sql += " ORDER BY dateAdded DESC"
  }

  // Calcule le nombre de lignes à ignorer selon la page courante
  const offset = (page - 1) * modelsPerPage

  // Limite le nombre de résultats et saute les lignes des pages précédentes
  sql += " LIMIT ? OFFSET ?"

  // Les deux derniers ? correspondent à LIMIT puis OFFSET
  placeholders.push(modelsPerPage, offset)

  try {
    return await db.all<Model[]>(sql, placeholders)
  } finally {
    await db.close()
  }
}


// getModelCount(filters)
// → nombre total de résultats
export async function getModelCount({ categorySlug, query, }: GetModelCountParams = {}): Promise<number> {
  const db = await getDBConnection()

  let sql = "SELECT COUNT(*) AS count FROM models"
  const conditions: string[] = []
  const placeholders: string[] = []

  if (categorySlug) {
    conditions.push("category = ?")
    placeholders.push(categorySlug)
  }

  if (query) {
    // Normalise la recherche comme dans getModels()
    const normalizedQuery = query.trim().toLowerCase()
    const searchPattern = `%${normalizedQuery}%`

    conditions.push(
      "(LOWER(name) LIKE ? OR LOWER(description) LIKE ?)"
    )

    placeholders.push(searchPattern, searchPattern)
  }

  if (conditions.length > 0) {
    sql += ` WHERE ${conditions.join(" AND ")}`
  }

  try {
    const result = await db.get<{ count: number }>(
      sql,
      placeholders
    )

    return result?.count ?? 0
  } finally {
    await db.close()
  }
}

/* getModels({category, query})

SELECT *
FROM models
WHERE category = ?
AND (
    LOWER(name) LIKE ?
    OR LOWER(description) LIKE ?
)

if (minimumLikes) {
  conditions.push("likes >= ?")
  placeholders.push(minimumLikes)
}

WHERE category = ?
AND (LOWER(name) LIKE ? OR LOWER(description) LIKE ?)
AND likes >= ?

*/


export async function getModelById(
  id: string | number
): Promise<Model | undefined> {
  const db = await getDBConnection()

  try {
    // db.get() renvoie undefined si aucune ligne ne correspond
    // Next renvoie vers notFound()
    return await db.get<Model>(
      "SELECT * FROM models WHERE id = ?",
      [id]
    )
  } finally {
    await db.close()
  }
}

/* 
Une règle pratique

Tu peux retenir cette règle simple :

db.get() → peut renvoyer undefined → il faut souvent vérifier le résultat.
db.all() → renvoie toujours un tableau ([] si aucun résultat) → pas besoin de vérifier son existence, seulement éventuellement sa longueur (.length) si ton métier l'exige.
*/