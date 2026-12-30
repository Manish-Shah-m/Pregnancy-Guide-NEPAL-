import { NextRequest } from "next/server";
import { rateLimit } from "@/lib/ratelimit";
import { inNepal } from "@/lib/geo";

export const dynamic = "force-dynamic";

// OpenRouteService directions (https://openrouteservice.org/dev/#/api-docs/v2/directions). The API key never leaves the server.
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const [a, b, c, d] = ["fromLat", "fromLon", "toLat", "toLon"].map((k) => Number(sp.get(k)));
  if (![a, b, c, d].every(Number.isFinite) || !inNepal(a, b) || !inNepal(c, d)) return Response.json({ error: "Invalid coordinates." }, { status: 400 });
  const key = process.env.ORS_API_KEY;
  if (!key) return Response.json({ error: "routing_not_configured" }, { status: 501 });
  if (!(await rateLimit("route", 30, 3600))) return Response.json({ error: "Too many route requests. Please try later." }, { status: 429 });
  try {
    const r = await fetch("https://api.openrouteservice.org/v2/directions/driving-car/geojson", {
      method: "POST", headers: { Authorization: key, "Content-Type": "application/json", Accept: "application/geo+json" },
      body: JSON.stringify({ coordinates: [[b, a], [d, c]] }), signal: AbortSignal.timeout(15000),
    });
    if (!r.ok) return Response.json({ error: r.status === 404 ? "No drivable route was found between these points." : "Routing is temporarily unavailable." }, { status: 502 });
    const j = (await r.json()) as { features: { geometry: { coordinates: [number, number][] }; properties: { summary: { distance: number; duration: number } } }[] };
    const f = j.features?.[0];
    if (!f) return Response.json({ error: "No route found." }, { status: 404 });
    return Response.json({ distanceKm: Math.round(f.properties.summary.distance / 100) / 10, durationMin: Math.round(f.properties.summary.duration / 60), coordinates: f.geometry.coordinates.map(([lo, la]) => [la, lo]) });
  } catch {
    return Response.json({ error: "Routing is temporarily unavailable." }, { status: 502 });
  }
}
