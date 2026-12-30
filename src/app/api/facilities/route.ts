import { NextRequest } from "next/server";
import { connectDB, dbConfigured } from "@/lib/db";
import { Facility } from "@/lib/models";
import { haversineKm, inNepal, type FacilityResult } from "@/lib/geo";
import { rateLimit } from "@/lib/ratelimit";
import { trackEvent } from "@/lib/content";
import { FACILITY_TYPES, PROVINCES } from "@/lib/nepal";

export const dynamic = "force-dynamic";

type OsmEl = { type: string; id: number; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: Record<string, string> };

function classify(t: Record<string, string>): string | null {
  const name = `${t.name ?? ""} ${t["name:en"] ?? ""}`.toLowerCase();
  const spec = (t["healthcare:speciality"] ?? "").toLowerCase();
  if (t.healthcare === "birthing_centre" || /birthing|safe delivery|prasuti kendra/.test(name)) return "birthing_center";
  if (t.healthcare === "laboratory" || t.amenity === "laboratory" || /laborator|pathology|diagnostic/.test(name)) return "laboratory";
  if (/matern|prasuti|women|gyn|obstet|ob-?gyn|mother/.test(name) || /gyn|obstet|matern/.test(spec)) return t.amenity === "hospital" || t.healthcare === "hospital" ? "maternity_hospital" : "gyn_clinic";
  if (t.amenity === "hospital" || t.healthcare === "hospital") return "hospital";
  if (t.amenity === "clinic" || t.healthcare === "clinic" || t.healthcare === "midwife") return "maternal_service";
  if (t.amenity === "doctors" || t.healthcare === "doctor") return "maternal_service";
  return null;
}

async function overpass(lat: number, lon: number, radiusM: number): Promise<FacilityResult[]> {
  const around = `(around:${radiusM},${lat},${lon})`;
  const q = `[out:json][timeout:20];(nwr["amenity"~"^(hospital|clinic|doctors)$"]${around};nwr["healthcare"~"^(hospital|clinic|doctor|birthing_centre|laboratory|midwife)$"]${around};);out center tags 120;`;
  const r = await fetch(process.env.OVERPASS_URL || "https://overpass-api.de/api/interpreter", {
    method: "POST", body: new URLSearchParams({ data: q }), headers: { "User-Agent": "PregnancyGuideNepal/1.0 (maternal health finder)" }, signal: AbortSignal.timeout(22000),
  });
  if (!r.ok) throw new Error(`Overpass ${r.status}`);
  const json = (await r.json()) as { elements: OsmEl[] };
  const out: FacilityResult[] = [];
  for (const e of json.elements) {
    const t = e.tags ?? {}; const type = classify(t); const la = e.lat ?? e.center?.lat; const lo = e.lon ?? e.center?.lon;
    if (!type || la == null || lo == null || !(t.name || t["name:en"])) continue;
    const addr = [t["addr:housenumber"], t["addr:street"], t["addr:suburb"], t["addr:city"] || t["addr:district"]].filter(Boolean).join(", ");
    out.push({ id: `osm-${e.type}-${e.id}`, name: t["name:en"] || t.name, type, address: addr || undefined, phone: t.phone || t["contact:phone"], website: t.website || t["contact:website"], services: [], lat: la, lon: lo, verified: false, source: "openstreetmap", osmUrl: `https://www.openstreetmap.org/${e.type}/${e.id}` });
  }
  return out;
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  if (!(await rateLimit("facilities", 40, 600))) return Response.json({ error: "Too many searches. Please wait a few minutes." }, { status: 429 });
  const lat = Number(sp.get("lat")); const lon = Number(sp.get("lon"));
  const hasLoc = sp.has("lat") && sp.has("lon") && Number.isFinite(lat) && Number.isFinite(lon);
  if (hasLoc && !inNepal(lat, lon)) return Response.json({ error: "That location is outside Nepal. Try searching for a place in Nepal." }, { status: 400 });
  const radiusKm = Math.min(50, Math.max(1, Number(sp.get("radius")) || 10));
  const type = sp.get("type") && sp.get("type")! in FACILITY_TYPES ? sp.get("type")! : undefined;
  const province = sp.get("province") && sp.get("province")! in PROVINCES ? sp.get("province")! : undefined;
  const district = sp.get("district")?.slice(0, 40) || undefined;
  const service = sp.get("service")?.slice(0, 40) || undefined;
  const results: FacilityResult[] = [];
  const notes: string[] = [];

  if (dbConfigured) {
    try {
      await connectDB();
      const f: Record<string, unknown> = { status: "active" };
      if (type) f.type = type; if (province) f.province = province; if (district) f.district = district; if (service) f.services = service;
      if (hasLoc) f.location = { $near: { $geometry: { type: "Point", coordinates: [lon, lat] }, $maxDistance: radiusKm * 1000 } };
      const docs = await Facility.find(f).limit(100).lean();
      for (const d of docs) results.push({ id: String(d._id), name: d.name, type: d.type, address: d.address, province: d.province, district: d.district, phone: d.phone, website: d.website, services: d.services ?? [], lat: d.location.coordinates[1], lon: d.location.coordinates[0], verified: Boolean(d.verified), source: "database" });
    } catch (e) { console.error("facilities db", e); notes.push("Our verified directory is temporarily unavailable."); }
  }

  if (hasLoc && !service) {
    try {
      const osm = await overpass(lat, lon, radiusKm * 1000);
      const known = new Set(results.map((r) => r.name.toLowerCase()));
      for (const o of osm) if (!known.has(o.name.toLowerCase()) && (!type || o.type === type)) results.push(o);
    } catch (e) { console.error("overpass", e); notes.push("OpenStreetMap data could not be loaded right now. Verified listings (if any) are still shown. You can retry in a moment."); }
  } else if (service) notes.push("Service filters apply to verified listings only.");

  if (hasLoc) for (const r of results) r.distanceKm = Math.round(haversineKm([lat, lon], [r.lat, r.lon]) * 10) / 10;
  results.sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0) || Number(b.verified) - Number(a.verified));
  void trackEvent("finder_search", hasLoc ? "location" : "browse");
  return Response.json({ facilities: results.slice(0, 120), notes });
}
