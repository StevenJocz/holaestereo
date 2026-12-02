// Aplica las migraciones de ./drizzle contra DATABASE_URL (idempotente).
// Se ejecuta en el despliegue: la app en producción no migra por sí sola.
import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL no está definida.");
  process.exit(1);
}
const pool = new pg.Pool({ connectionString: url, max: 1 });
try {
  await migrate(drizzle(pool), { migrationsFolder: "./drizzle" });
  console.log("Migraciones aplicadas.");
} finally {
  await pool.end();
}
