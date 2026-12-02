import type { WpClient, WpEndpoint } from "./types";

export function createWpClient(baseUrl: string, fetchImpl: typeof fetch = fetch): WpClient {
  return {
    async fetchAll<T>(endpoint: WpEndpoint): Promise<T[]> {
      const all: T[] = [];
      let totalPages = 1;
      for (let page = 1; page <= totalPages; page++) {
        const res = await fetchImpl(`${baseUrl}/${endpoint}?per_page=100&page=${page}`);
        if (!res.ok) throw new Error(`WordPress ${endpoint} página ${page}: HTTP ${res.status}`);
        totalPages = Number(res.headers.get("X-WP-TotalPages") ?? 1);
        all.push(...((await res.json()) as T[]));
      }
      return all;
    },
  };
}
