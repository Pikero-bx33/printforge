import { getDatabase } from "@/app/lib/db";
import type {
  Model,
  GetModelsParams,
  GetModelCountParams,
} from "@/app/types/models";

export async function getModels({
  categorySlug,
  query,
  sort,
  page = 1,
  modelsPerPage = 4,
}: GetModelsParams = {}): Promise<Model[]> {
  let sql = "SELECT * FROM models";
  const conditions: string[] = [];
  const args: (string | number)[] = [];

  if (categorySlug) {
    conditions.push("category = ?");
    args.push(categorySlug);
  }

  if (query) {
    const normalizedSearch = query.trim().toLowerCase();
    const searchPattern = `%${normalizedSearch}%`;

    conditions.push(
      "(LOWER(name) LIKE ? OR LOWER(description) LIKE ?)"
    );

    args.push(searchPattern, searchPattern);
  }

  if (conditions.length > 0) {
    sql += ` WHERE ${conditions.join(" AND ")}`;
  }

  if (sort === "alpha") {
    sql += " ORDER BY name ASC";
  } else if (sort === "popular") {
    sql += " ORDER BY likes DESC";
  } else if (sort === "recent") {
    sql += " ORDER BY dateAdded DESC";
  } else {
    sql += " ORDER BY id ASC";
  }

  const offset = (page - 1) * modelsPerPage;

  sql += " LIMIT ? OFFSET ?";
  args.push(modelsPerPage, offset);

  const db = await getDatabase();
  const result = await db.execute({
    sql,
    args,
  });

  return result.rows.map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    description: String(row.description),
    likes: Number(row.likes),
    image: String(row.image),
    category: String(row.category),
    dateAdded: String(row.dateAdded),
  })) as Model[];
}

export async function getModelCount({
  categorySlug,
  query,
}: GetModelCountParams = {}): Promise<number> {
  let sql = "SELECT COUNT(*) AS count FROM models";
  const conditions: string[] = [];
  const args: string[] = [];

  if (categorySlug) {
    conditions.push("category = ?");
    args.push(categorySlug);
  }

  if (query) {
    const normalizedQuery = query.trim().toLowerCase();
    const searchPattern = `%${normalizedQuery}%`;

    conditions.push(
      "(LOWER(name) LIKE ? OR LOWER(description) LIKE ?)"
    );

    args.push(searchPattern, searchPattern);
  }

  if (conditions.length > 0) {
    sql += ` WHERE ${conditions.join(" AND ")}`;
  }

  const db = await getDatabase();
  const result = await db.execute({
    sql,
    args,
  });

  const row = result.rows[0] as unknown as {
    count: number;
  };

  return Number(row?.count ?? 0);
}

export async function getModelById(
  id: string | number
): Promise<Model | undefined> {
  const db = await getDatabase();
  const result = await db.execute({
    sql: "SELECT * FROM models WHERE id = ?",
    args: [id],
  });

  const row = result.rows[0];

  if (!row) {
    return undefined;
  }

  return {
    id: Number(row.id),
    name: String(row.name),
    description: String(row.description),
    likes: Number(row.likes),
    image: String(row.image),
    category: String(row.category),
    dateAdded: String(row.dateAdded),
  };
}