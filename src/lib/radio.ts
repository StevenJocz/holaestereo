/** Stream de la emisora (Shoutcast de Intermedia Colombia, el mismo que usa holaestereo.com). */
export const DEFAULT_STREAM_URL = "https://server1.intermediacolombia.com:8004/stream";

/** URL del stream de origen: `STREAM_URL` si está definida y es http(s); si no, la de la emisora. */
export function upstreamStreamUrl(env: string | undefined = process.env.STREAM_URL): string {
  try {
    const url = new URL(env?.trim() || DEFAULT_STREAM_URL);
    if (url.protocol === "http:" || url.protocol === "https:") return url.href;
  } catch {
    /* URL inválida: se usa la de la emisora. */
  }
  return DEFAULT_STREAM_URL;
}

/** Estadísticas Shoutcast (título de la canción) del mismo servidor del stream. */
export function upstreamStatsUrl(streamUrl: string = upstreamStreamUrl()): string {
  return `${new URL(streamUrl).origin}/stats?sid=1&json=1`;
}
