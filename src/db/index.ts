import "server-only";

import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { schema } from "./schema";

function createDatabase() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is missing. Add the pooled Neon connection string to .env.local or the deployment environment.",
    );
  }

  const pool = new Pool({
    connectionString,
    max: 5,
    idleTimeoutMillis: 20_000,
    connectionTimeoutMillis: 10_000,
    allowExitOnIdle: true,
  });

  pool.on("error", (error) => {
    // Do not log connection strings or credentials.
    console.error("Unexpected PostgreSQL pool error:", error.message);
  });

  return { pool, db: drizzle(pool, { schema }) };
}

type DatabaseInstance = ReturnType<typeof createDatabase>;

const globalForDatabase = globalThis as typeof globalThis & {
  nihongoDatabase?: DatabaseInstance;
};

/** Lazily initialize the database so builds do not require production secrets. */
export function getDatabase() {
  globalForDatabase.nihongoDatabase ??= createDatabase();
  return globalForDatabase.nihongoDatabase.db;
}

/** Close the pool in scripts and tests; do not call this after each web request. */
export async function closeDatabase() {
  const instance = globalForDatabase.nihongoDatabase;
  if (instance) {
    await instance.pool.end();
    delete globalForDatabase.nihongoDatabase;
  }
}
