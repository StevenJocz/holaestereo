export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const response = await fetch("http://server1.intermediacolombia.com:8004/stats?sid=1&json=1", { cache: "no-store", signal: AbortSignal.timeout(5000), redirect: "error" });
    if (!response.ok) throw new Error("Metadata unavailable");
    const data: { songtitle?: unknown } = await response.json();
    const title = typeof data.songtitle === "string" ? data.songtitle.trim().slice(0, 200) : "";
    return Response.json({ title: title || null }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ title: null }, { headers: { "Cache-Control": "no-store" } });
  }
}
