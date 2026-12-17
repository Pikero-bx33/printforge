import { createClient, type Client } from "@libsql/client";
import { seedCategories } from "./seeds/seed_categories";
import { seedModels } from "./seeds/seed_models";

let database: Promise<Client> | undefined;

async function connect() {
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (!url && process.env.VERCEL_ENV === "preview") {
    const preview = createClient({ url: ":memory:" });
    try {
      await preview.executeMultiple(`
        CREATE TABLE categories (
          slug TEXT PRIMARY KEY,
          name TEXT NOT NULL
        );
        CREATE TABLE models (
          id INTEGER PRIMARY KEY,
          name TEXT NOT NULL,
          description TEXT NOT NULL,
          likes INTEGER NOT NULL DEFAULT 0,
          image TEXT NOT NULL,
          category TEXT NOT NULL,
          dateAdded TEXT NOT NULL
        );
      `);
      await seedCategories(preview);
      await seedModels(preview);
      return preview;
    } catch (error) {
      preview.close();
      throw error;
    }
  }

  if (!url) throw new Error("TURSO_DATABASE_URL is not defined");
  if (!authToken) throw new Error("TURSO_AUTH_TOKEN is not defined");

  return createClient({ url, authToken });
}

export function getDatabase() {
  database ??= connect();
  return database;
}
