import { createDb, migrateDb, type DbHandle } from "@/lib/db";

/** Base PostgreSQL (PGlite) en memoria, migrada con las mismas migraciones que producción. */
export async function makeDb(): Promise<DbHandle> {
  const handle = await createDb({ pgliteDir: null, url: "" });
  await migrateDb(handle);
  return handle;
}
