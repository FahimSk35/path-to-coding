import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import * as schema from "./schema";

export type DB = PgDatabase<PgQueryResultHKT, typeof schema>;

// Production / Vercel: DATABASE_URL points at Neon Postgres.
// Local dev without DATABASE_URL: an embedded Postgres (PGlite) in ./.data.
let dbPromise: Promise<DB> | null = null;

async function create(): Promise<DB> {
  const url = process.env.DATABASE_URL;
  if (url) return drizzleNeon(neon(url), { schema }) as unknown as DB;
  (await import("node:fs")).mkdirSync("./.data", { recursive: true });
  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  return drizzle(new PGlite("./.data/pglite"), { schema }) as unknown as DB;
}

export function getDb(): Promise<DB> {
  return (dbPromise ??= create());
}

export { schema };
