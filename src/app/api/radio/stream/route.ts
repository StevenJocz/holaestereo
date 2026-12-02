import { upstreamStreamUrl } from "@/lib/radio";

// La emisora publica su señal por un servidor externo. El navegador la recibe desde el mismo
// origen para que funcione por HTTPS sin contenido mixto. El origen sale de STREAM_URL.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const upstream = await fetch(upstreamStreamUrl(), {
      cache: "no-store", signal: request.signal, redirect: "error",
    });
    if (!upstream.ok || !upstream.body) throw new Error("Stream unavailable");
    return new Response(upstream.body, { headers: { "Content-Type": "audio/aac", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
  } catch {
    return new Response("Transmisión no disponible", { status: 502 });
  }
}
