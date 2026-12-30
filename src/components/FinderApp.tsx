"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Map as LMap, LayerGroup, Polyline } from "leaflet";
import { BadgeCheck, CircleHelp, ExternalLink, List, LocateFixed, MapIcon, Navigation, Phone, Search, X, Globe } from "lucide-react";
import { FACILITY_TYPES, FACILITY_SERVICES, PROVINCES } from "@/lib/nepal";
import { haversineKm, type FacilityResult } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { useI18n } from "./I18nProvider";

type Route = { distanceKm: number; durationMin: number; coordinates: [number, number][] } | { approx: true; distanceKm: number };
const NEPAL_CENTER: [number, number] = [28.2, 84.1];
const PIN: Record<string, string> = { maternity_hospital: "#cf4f6a", hospital: "#16224a", gyn_clinic: "#8a6bb0", birthing_center: "#ea7458", laboratory: "#4c6fb0", maternal_service: "#d49a3a" };

export function FinderApp({ defaultProvince, defaultDistrict }: { defaultProvince?: string; defaultDistrict?: string }) {
  const { lang } = useI18n();
  const mapEl = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const layer = useRef<LayerGroup | null>(null);
  const routeLine = useRef<Polyline | null>(null);
  const Lref = useRef<typeof import("leaflet") | null>(null);
  const [ready, setReady] = useState(false);
  const [origin, setOrigin] = useState<[number, number] | null>(null);
  const [originLabel, setOriginLabel] = useState("");
  const [results, setResults] = useState<FacilityResult[]>([]);
  const [selected, setSelected] = useState<FacilityResult | null>(null);
  const [route, setRoute] = useState<Route | null>(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ kind: "info" | "error"; text: string }[]>([]);
  const [view, setView] = useState<"list" | "map">("list");
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [radius, setRadius] = useState("10");
  const [service, setService] = useState("");
  const [province, setProvince] = useState(defaultProvince ?? "");
  const [district, setDistrict] = useState(defaultDistrict ?? "");

  // Initialise the map once (client only).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = await import("leaflet");
      if (cancelled || !mapEl.current || map.current) return;
      Lref.current = L;
      const m = L.map(mapEl.current, { zoomControl: true }).setView(NEPAL_CENTER, 7);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(m);
      layer.current = L.layerGroup().addTo(m);
      map.current = m; setReady(true);
    })();
    return () => { cancelled = true; map.current?.remove(); map.current = null; };
  }, []);

  const pin = useCallback((f: FacilityResult, active: boolean) => {
    const L = Lref.current!;
    const c = PIN[f.type] ?? "#16224a";
    return L.divIcon({ className: "", iconSize: [active ? 34 : 28, active ? 34 : 28], iconAnchor: [14, 28],
      html: `<span style="display:block;width:${active ? 34 : 28}px;height:${active ? 34 : 28}px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${c};border:3px solid ${f.verified ? "#fff" : "#f4e2b0"};box-shadow:0 3px 8px rgba(0,0,0,.35)"></span>` });
  }, []);

  // Draw markers whenever results/selection change.
  useEffect(() => {
    const L = Lref.current; if (!ready || !L || !layer.current) return;
    layer.current.clearLayers();
    results.forEach((f) => L.marker([f.lat, f.lon], { icon: pin(f, selected?.id === f.id), title: f.name, keyboard: true }).on("click", () => select(f)).addTo(layer.current!));
    if (origin) L.circleMarker(origin, { radius: 8, color: "#fff", weight: 3, fillColor: "#6a5aa6", fillOpacity: 1 }).bindTooltip("Search centre").addTo(layer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [results, selected, origin, ready]);

  const fit = useCallback((pts: [number, number][]) => { if (map.current && pts.length) map.current.fitBounds(pts, { padding: [40, 40], maxZoom: 15 }); }, []);

  const search = useCallback(async (c: [number, number] | null, label: string) => {
    setLoading(true); setMsg([]); setSelected(null); setRoute(null); routeLine.current?.remove();
    try {
      const p = new URLSearchParams({ radius, ...(type && { type }), ...(service && { service }), ...(province && { province }), ...(district && { district }) });
      if (c) { p.set("lat", String(c[0])); p.set("lon", String(c[1])); }
      const r = await fetch(`/api/facilities?${p}`); const j = await r.json();
      if (!r.ok) { setMsg([{ kind: "error", text: j.error ?? "Search failed." }]); setResults([]); return; }
      setResults(j.facilities); setOrigin(c); setOriginLabel(label);
      setMsg([...(j.notes as string[]).map((t) => ({ kind: "info" as const, text: t })), ...(j.facilities.length === 0 ? [{ kind: "info" as const, text: "No facilities found here. Try a larger distance or another place. Our listings are not exhaustive." }] : [])]);
      fit([...(c ? [c] : []), ...j.facilities.slice(0, 25).map((f: FacilityResult) => [f.lat, f.lon] as [number, number])]);
    } catch { setMsg([{ kind: "error", text: "Could not reach the search service. Check your connection and try again." }]); }
    finally { setLoading(false); }
  }, [radius, type, service, province, district, fit]);

  const locate = () => {
    if (!navigator.geolocation) { setMsg([{ kind: "error", text: "Your browser cannot share location. Please search by place name instead." }]); return; }
    setLoading(true); setMsg([{ kind: "info", text: "Your browser will ask for permission. We use your location only for this search and do not store it." }]);
    navigator.geolocation.getCurrentPosition(
      (pos) => search([pos.coords.latitude, pos.coords.longitude], "Your location"),
      (err) => { setLoading(false); setMsg([{ kind: "error", text: err.code === 1 ? "Location permission was declined. No problem: search by place name or district below." : "We could not get your location. Please search by place name instead." }]); },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  };

  const manual = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = q.trim() || (district ? `${district} district` : "");
    if (!text) { setMsg([{ kind: "error", text: "Enter a town, ward or district in Nepal." }]); return; }
    setLoading(true); setMsg([]);
    try {
      const r = await fetch(`/api/geocode?q=${encodeURIComponent(text)}`); const j = await r.json();
      if (!r.ok || !j.places?.length) { setLoading(false); setMsg([{ kind: "error", text: j.error ?? "We could not find that place. Try a nearby town or the district name." }]); return; }
      const p = j.places[0]; await search([p.lat, p.lon], p.name.split(",").slice(0, 2).join(","));
    } catch { setLoading(false); setMsg([{ kind: "error", text: "Place search failed. Please try again." }]); }
  };

  function select(f: FacilityResult) { setSelected(f); setRoute(null); routeLine.current?.remove(); map.current?.setView([f.lat, f.lon], Math.max(map.current.getZoom(), 14)); }

  const getRoute = async (f: FacilityResult) => {
    if (!origin) { setMsg([{ kind: "info", text: "Use 'Find healthcare near me' or search a place first so we know where to start the route." }]); return; }
    try {
      const r = await fetch(`/api/route?fromLat=${origin[0]}&fromLon=${origin[1]}&toLat=${f.lat}&toLon=${f.lon}`); const j = await r.json();
      if (!r.ok) { setRoute({ approx: true, distanceKm: Math.round(haversineKm(origin, [f.lat, f.lon]) * 10) / 10 }); if (j.error !== "routing_not_configured") setMsg([{ kind: "info", text: j.error }]); return; }
      setRoute(j); routeLine.current?.remove();
      const L = Lref.current!; routeLine.current = L.polyline(j.coordinates, { color: "#ea7458", weight: 5, opacity: 0.9 }).addTo(map.current!);
      setView("map"); map.current!.fitBounds(routeLine.current.getBounds(), { padding: [50, 50] });
    } catch { setRoute({ approx: true, distanceKm: Math.round(haversineKm(origin, [f.lat, f.lon]) * 10) / 10 }); }
  };

  useEffect(() => { if (view === "map") setTimeout(() => map.current?.invalidateSize(), 50); }, [view]);

  const Badge = ({ f }: { f: FacilityResult }) => f.verified
    ? <span className="inline-flex items-center gap-1 rounded-full bg-[#e7e2f4] px-2 py-0.5 text-xs font-bold text-[#4a3c85]"><BadgeCheck size={13} aria-hidden />Verified</span>
    : <span className="inline-flex items-center gap-1 rounded-full bg-butter px-2 py-0.5 text-xs font-bold text-midnight"><CircleHelp size={13} aria-hidden />Unverified (OpenStreetMap)</span>;

  const dirs = (f: FacilityResult) => origin ? `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${origin[0]}%2C${origin[1]}%3B${f.lat}%2C${f.lon}` : `https://www.openstreetmap.org/?mlat=${f.lat}&mlon=${f.lon}#map=16/${f.lat}/${f.lon}`;

  const Details = ({ f }: { f: FacilityResult }) => (
    <div>
      <div className="flex items-start justify-between gap-3"><div><Badge f={f} /><h2 className="mt-2 font-display text-2xl leading-tight">{f.name}</h2><p className="text-sm text-slate">{FACILITY_TYPES[f.type]?.[lang] ?? f.type}{f.distanceKm != null && <> · <span className="num">{f.distanceKm} km</span> away</>}</p></div>
        <button aria-label="Close details" onClick={() => { setSelected(null); setRoute(null); routeLine.current?.remove(); }} className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-black/5"><X size={18} /></button></div>
      <dl className="mt-3 space-y-1.5 text-sm">
        {f.address && <div><dt className="sr-only">Address</dt><dd>{f.address}</dd></div>}
        {(f.district || f.province) && <div><dt className="sr-only">Area</dt><dd>{[f.district, f.province].filter(Boolean).join(", ")}</dd></div>}
        {f.phone && <div className="flex items-center gap-2"><Phone size={14} aria-hidden /><a className="font-semibold underline" href={`tel:${f.phone.replace(/[^+\d]/g, "")}`}>{f.phone}</a></div>}
        {f.website && /^https?:\/\//.test(f.website) && <div className="flex items-center gap-2"><Globe size={14} aria-hidden /><a className="font-semibold underline" href={f.website} target="_blank" rel="noopener noreferrer">Website</a></div>}
        {f.services.length > 0 ? <div><dt className="eyebrow mt-2">Verified services</dt><dd className="mt-1 flex flex-wrap gap-1.5">{f.services.map((s) => <span key={s} className="rounded-full bg-ink/5 px-2 py-0.5 text-xs font-semibold">{s}</span>)}</dd></div> : <p className="text-xs text-slate">Services and opening hours are not confirmed. Please call ahead, especially in an emergency.</p>}
      </dl>
      {route && <p className="mt-3 rounded-xl bg-[#e7e2f4] px-3 py-2 text-sm font-semibold" role="status">{"approx" in route ? <>About <span className="num">{route.distanceKm} km</span> in a straight line. Detailed driving time is not available.</> : <><span className="num">{route.distanceKm} km</span> · about <span className="num">{route.durationMin} min</span> by road</>}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={() => getRoute(f)} className="btn btn-ink !min-h-11 text-sm"><Navigation size={16} aria-hidden />Show route</button>
        <a href={dirs(f)} target="_blank" rel="noopener noreferrer" className="btn btn-line !min-h-11 text-sm">Open directions<ExternalLink size={14} aria-hidden /></a>
      </div>
      {f.source === "openstreetmap" && f.osmUrl && <p className="mt-3 text-xs text-slate">Data © OpenStreetMap contributors, community-maintained and may be outdated. <a href={f.osmUrl} target="_blank" rel="noopener noreferrer" className="underline">View on OSM</a></p>}
    </div>
  );

  return (
    <div className="relative grid lg:h-[calc(100vh-7.5rem)] lg:grid-cols-[430px_1fr]">
      {/* mobile switcher */}
      <div className="sticky top-[60px] z-30 flex gap-1 border-b border-ink/10 bg-bone p-2 lg:hidden" role="tablist" aria-label="List or map">
        {([["list", "List", List], ["map", "Map", MapIcon]] as const).map(([k, l, I]) => <button key={k} role="tab" aria-selected={view === k} onClick={() => setView(k)} className={cn("flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full font-semibold", view === k ? "bg-ink text-bone" : "bg-ink/5")}><I size={16} aria-hidden />{l}{k === "list" && results.length > 0 && <span className="num text-xs opacity-70">({results.length})</span>}</button>)}
      </div>

      <section aria-label="Search and results" className={cn("flex min-h-0 flex-col border-ink/10 bg-bone lg:border-r", view === "map" && "hidden lg:flex")}>
        <div className="space-y-4 border-b border-ink/10 p-4">
          <button onClick={locate} disabled={loading} className="btn btn-primary w-full"><LocateFixed size={18} aria-hidden />{lang === "ne" ? "मेरो नजिकको स्वास्थ्य सेवा खोज्नुहोस्" : "Find healthcare near me"}</button>
          <form onSubmit={manual} className="space-y-3" aria-label="Search by place">
            <div className="flex gap-2"><div className="relative flex-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate" aria-hidden /><label htmlFor="place" className="sr-only">Place in Nepal</label><input id="place" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Or search a town or district" className="field !pl-9" /></div><button className="btn btn-ink !px-4">Go</button></div>
            <div className="grid grid-cols-2 gap-2">
              <div><label htmlFor="prov" className="sr-only">Province</label><select id="prov" value={province} onChange={(e) => { setProvince(e.target.value); setDistrict(""); }} className="field !min-h-11 text-sm"><option value="">All provinces</option>{Object.entries(PROVINCES).map(([p, v]) => <option key={p} value={p}>{lang === "ne" ? v.ne : p}</option>)}</select></div>
              <div><label htmlFor="dist" className="sr-only">District</label><select id="dist" value={district} onChange={(e) => setDistrict(e.target.value)} className="field !min-h-11 text-sm"><option value="">All districts</option>{(PROVINCES[province]?.districts ?? Object.values(PROVINCES).flatMap((v) => v.districts).sort()).map((d) => <option key={d}>{d}</option>)}</select></div>
              <div><label htmlFor="rad" className="sr-only">Distance</label><select id="rad" value={radius} onChange={(e) => setRadius(e.target.value)} className="field !min-h-11 text-sm">{[3, 5, 10, 25, 50].map((r) => <option key={r} value={r}>Within {r} km</option>)}</select></div>
              <div><label htmlFor="svc" className="sr-only">Service</label><select id="svc" value={service} onChange={(e) => setService(e.target.value)} className="field !min-h-11 text-sm"><option value="">Any service</option>{FACILITY_SERVICES.map((s) => <option key={s}>{s}</option>)}</select></div>
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Facility type">
              <button type="button" aria-pressed={!type} onClick={() => setType("")} className={cn("rounded-full border px-3 py-1 text-xs font-bold", !type ? "border-ink bg-ink text-bone" : "border-ink/20")}>All types</button>
              {Object.entries(FACILITY_TYPES).map(([k, v]) => <button type="button" key={k} aria-pressed={type === k} onClick={() => setType(type === k ? "" : k)} className={cn("flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold", type === k ? "border-ink bg-ink text-bone" : "border-ink/20")}><span className="size-2 rounded-full" style={{ background: PIN[k] }} />{v[lang]}</button>)}
            </div>
          </form>
          {origin && <button onClick={() => search(origin, originLabel)} className="text-sm font-semibold underline">Apply filters to this search</button>}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-4" aria-live="polite">
          {loading && <p className="animate-pulse text-slate">Searching…</p>}
          {msg.map((m, i) => <p key={i} role={m.kind === "error" ? "alert" : "status"} className={cn("mb-3 rounded-lg px-3 py-2 text-sm font-semibold", m.kind === "error" ? "bg-rose-soft text-alert" : "bg-lavender-soft")}>{m.text}</p>)}
          {!loading && results.length === 0 && msg.length === 0 && <div className="rounded-2xl bg-paper p-5 text-sm text-ink-2"><p className="font-semibold">How it works</p><p className="mt-1">Allow location when your browser asks, or search a place. We show verified listings first, then community-maintained OpenStreetMap data, clearly marked as unverified. Always call ahead in an emergency, or dial <b>102</b>.</p></div>}
          {originLabel && results.length > 0 && <p className="mb-3 text-sm text-slate"><span className="num font-bold text-ink">{results.length}</span> results near <b>{originLabel}</b></p>}
          <ul className="space-y-2.5">{results.map((f) => (
            <li key={f.id}><button onClick={() => { select(f); }} aria-current={selected?.id === f.id} className={cn("w-full rounded-2xl border bg-white p-4 text-left transition hover:shadow-md", selected?.id === f.id ? "border-[#6a5aa6] ring-2 ring-[#6a5aa6]/20" : "border-ink/10")}>
              <span className="flex items-center justify-between gap-2"><Badge f={f} />{f.distanceKm != null && <span className="num text-sm font-bold">{f.distanceKm} km</span>}</span>
              <span className="mt-1.5 block font-semibold leading-snug">{f.name}</span>
              <span className="flex items-center gap-1.5 text-xs text-slate"><span className="size-2 rounded-full" style={{ background: PIN[f.type] }} />{FACILITY_TYPES[f.type]?.[lang]}{f.address ? ` · ${f.address}` : ""}</span>
            </button></li>))}</ul>
        </div>
        {selected && <div className="hidden border-t border-ink/10 bg-white p-4 lg:block"><Details f={selected} /></div>}
      </section>

      <section aria-label="Map" className={cn("relative h-[calc(100vh-10rem)] lg:h-auto", view === "list" && "hidden lg:block")}>
        <div ref={mapEl} className="absolute inset-0" />
        {!ready && <div className="absolute inset-0 grid place-items-center bg-sand/50 text-slate">Loading map…</div>}
        {/* mobile bottom sheet */}
        {selected && <div className="absolute inset-x-0 bottom-0 z-[500] max-h-[65%] overflow-y-auto rounded-t-3xl bg-white p-5 shadow-[0_-10px_40px_rgba(0,0,0,.2)] lg:hidden" role="dialog" aria-label="Facility details"><div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-ink/15" /><Details f={selected} /></div>}
      </section>
    </div>
  );
}
