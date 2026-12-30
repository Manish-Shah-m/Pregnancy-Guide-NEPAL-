import { NextRequest } from "next/server";
import { rateLimit } from "@/lib/ratelimit";

export const dynamic = "force-dynamic";

// Server-side proxy to OSM Nominatim (usage policy: identify the app, max ~1 req/s, no autocomplete).
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim().slice(0, 120);
  if (!q || q.length < 2) return Response.json({ error: "Type a place name." }, { status: 400 });
  if (!(await rateLimit("geocode", 20, 600))) return Response.json({ error: "Too many searches. Please wait a few minutes." }, { status: 429 });
  try {
    const url = new URL("https://nominatim.openstreetmap.org/search");
    url.search = new URLSearchParams({ q: `${q}, Nepal`, format: "jsonv2", countrycodes: "np", limit: "5", addressdetails: "0" }).toString();
    const r = await fetch(url, { headers: { "User-Agent": `PregnancyGuideNepal/1.0 (${process.env.NOMINATIM_CONTACT || "maternal health finder"})`, "Accept-Language": "en" }, next: { revalidate: 86400 }, signal: AbortSignal.timeout(10000) });
    if (!r.ok) throw new Error(String(r.status));
    const data = (await r.json()) as { display_name: string; lat: string; lon: string }[];
    return Response.json({ places: data.map((p) => ({ name: p.display_name, lat: Number(p.lat), lon: Number(p.lon) })) });
  } catch {
    return Response.json({ error: "Place search is unavailable right now. Please try again shortly." }, { status: 502 });
  }
}
