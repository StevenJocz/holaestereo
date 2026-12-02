import fs from "node:fs";
import path from "node:path";
import { createDb, migrateDb } from "../src/lib/db";
import { createWpClient } from "../src/lib/wp/client";
import { importAll } from "../src/lib/wp/import";

const BASE = "https://www.holaestereo.com/wp-json/wp/v2";

async function download(url: string, dest: string): Promise<boolean> {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url);
      if (res.status === 404) return false;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
      return true;
    } catch {
      if (attempt === 3) return false;
      await new Promise((r) => setTimeout(r, 500 * attempt));
    }
  }
  return false;
}

async function main() {
  const handle = await createDb();
  try {
    await migrateDb(handle);
    const result = await importAll(handle.db, {
      client: createWpClient(BASE),
      download,
      mediaDir: path.join(process.cwd(), "public", "media"),
    });
    const { failedMedia, ...counts } = result;
    console.log(counts);
    console.log(`failedMedia (${failedMedia.length}):`);
    for (const u of failedMedia) console.log(`  ${u}`);
  } finally {
    await handle.close();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
