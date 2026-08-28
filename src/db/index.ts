import { drizzle } from "drizzle-orm/node-postgres";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __autoCarePool?: Pool;
  __autoCareDb?: NodePgDatabase;
};

function getPool(): Pool {
  if (!globalForDb.__autoCarePool) {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error("DATABASE_URL is required");
    }
    globalForDb.__autoCarePool = new Pool({ connectionString: databaseUrl });
  }
  return globalForDb.__autoCarePool;
}

export function getDb(): NodePgDatabase {
  if (!globalForDb.__autoCareDb) {
    globalForDb.__autoCareDb = drizzle(getPool());
  }
  return globalForDb.__autoCareDb;
}

/**
 * Lazily initialised Drizzle client so build-time module evaluation never
 * requires a live database connection.
 */
export const db = new Proxy({} as NodePgDatabase, {
  get(_target, property, receiver) {
    const instance = getDb() as unknown as Record<string | symbol, unknown>;
    const value = instance[property];
    if (typeof value === "function") {
      return value.bind(instance);
    }
    return Reflect.get(instance, property, receiver);
  },
});

export { getPool as pool };
