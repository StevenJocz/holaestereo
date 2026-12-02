import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { importAll } from "@/lib/wp/import";
import type { WpClient } from "@/lib/wp/types";
import type { DbHandle } from "@/lib/db";
import { makeDb } from "./helpers";
import posts from "./fixtures/wp-posts.json";
import cats from "./fixtures/wp-categories.json";
import media from "./fixtures/wp-media.json";
import pages from "./fixtures/wp-pages.json";

const data: Record<string, unknown[]> = { posts, categories: cats, media, pages };
const client: WpClient = { fetchAll: async <T>(e: string) => data[e] as T[] };
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "hs-media-"));

describe("importAll", () => {
  let h: DbHandle;
  beforeAll(async () => {
    h = await makeDb();
  });
  afterAll(() => h.close());

  it("importa, es idempotente y no repite descargas", async () => {
    const dir = tmp();
    let downloads = 0;
    const download = async (_u: string, dest: string) => {
      downloads++;
      fs.writeFileSync(dest, "x");
      return true;
    };
    const r1 = await importAll(h.db, { client, download, mediaDir: dir });
    expect(r1).toMatchObject({ posts: 3, categories: 2, pages: 1, media: 2, failedMedia: [] });
    const first = downloads;
    const r2 = await importAll(h.db, { client, download, mediaDir: dir });
    expect(r2).toMatchObject({ posts: 3, categories: 2, pages: 1, media: 2 });
    expect(downloads).toBe(first);
  });

  it("si un medio falla, la entrada se guarda y se informa", async () => {
    const h2 = await makeDb();
    const r = await importAll(h2.db, { client, download: async () => false, mediaDir: tmp() });
    expect(r.posts).toBe(3);
    expect(r.failedMedia.length).toBeGreaterThan(0);
    await h2.close();
  });
});
