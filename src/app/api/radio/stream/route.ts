// La emisora publica su señal por HTTP. El navegador la recibe desde el mismo
// origen para que también funcione cuando el sitio se sirva por HTTPS.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const upstream = await fetch("http://server1.intermediacolombia.com:8004/stream", {
      cache: "no-store", signal: request.signal, redirect: "error",
    });
    if (!upstream.ok || !upstream.body) throw new Error("Stream unavailable");
    return new Response(upstream.body, { headers: { "Content-Type": "audio/aac", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
  } catch {
    return new Response("Transmisión no disponible", { status: 502 });
  }
}
