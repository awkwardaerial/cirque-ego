import path from "path";
import fs from "fs";
import { PGlite } from "@electric-sql/pglite";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import postgres from "postgres";
import { drizzle as drizzlePostgres } from "drizzle-orm/postgres-js";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import type { PgliteDatabase } from "drizzle-orm/pglite";
import * as schema from "./schema";

export const LOCAL_DB_DIR = path.join(process.cwd(), ".data", "cirque-ego");

type AppDb = PostgresJsDatabase<typeof schema> | PgliteDatabase<typeof schema>;

export function useLocalDatabase() {
  if (process.env.USE_LOCAL_DB === "1") return true;
  if (!process.env.DATABASE_URL) return true;
  return false;
}

function createPostgresDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const client = postgres(url, { prepare: false });
  return drizzlePostgres(client, { schema });
}

function createLocalDb() {
  fs.mkdirSync(LOCAL_DB_DIR, { recursive: true });
  const client = new PGlite(LOCAL_DB_DIR);
  return drizzlePglite(client, { schema });
}

let dbInstance: AppDb | null = null;

export function getDb(): AppDb {
  if (!dbInstance) {
    dbInstance = useLocalDatabase() ? createLocalDb() : createPostgresDb();
  }
  return dbInstance;
}

/** Lazy proxy so setup scripts can import this module without opening a DB connection. */
export const db = new Proxy({} as AppDb, {
  get(_target, prop) {
    const instance = getDb();
    const value = Reflect.get(instance as object, prop);
    return typeof value === "function" ? value.bind(instance) : value;
  },
});

export async function ensureLocalDatabase() {
  if (!useLocalDatabase()) return;

  fs.mkdirSync(LOCAL_DB_DIR, { recursive: true });
  const client = new PGlite(LOCAL_DB_DIR);
  const localDb = drizzlePglite(client, { schema });

  try {
    await migrate(localDb, { migrationsFolder: "./drizzle" });
    const { seed } = await import("./seed");
    await seed(localDb);
  } finally {
    await client.close();
  }
}
