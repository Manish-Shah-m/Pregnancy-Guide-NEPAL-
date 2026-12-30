"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { saveArticleAction, setArticleStatusAction, saveFacilityAction, facilityStatusAction, setUserAction, moderateAction, resolveReportAction, saveWeekAction, seedContentAction } from "@/actions/admin";
import { CATEGORIES } from "@/data/articles";
import { FACILITY_SERVICES, FACILITY_TYPES, PROVINCES } from "@/lib/nepal";
import { IMG } from "@/lib/images";
import { WEEKS } from "@/data/weeks";
import { cn } from "@/lib/utils";
import { Field } from "./ui";

function useAct() {
  const router = useRouter(); const [pending, start] = useTransition(); const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const act = (fn: () => Promise<{ ok?: boolean; error?: string; message?: string; id?: string }>, after?: (id?: string) => void) => start(async () => { const r = await fn(); setMsg({ ok: r.ok !== false, text: r.error ?? r.message ?? "Saved." }); if (r.ok !== false) { after?.(r.id); router.refresh(); } });
  const Msg = () => msg ? <p role={msg.ok ? "status" : "alert"} className={cn("rounded-lg px-3 py-2 text-sm font-semibold", msg.ok ? "bg-lavender-soft" : "bg-rose-soft text-alert")}>{msg.text}</p> : null;
  return { act, pending, Msg, router };
}

export function RegChart({ data }: { data: { day: string; n: number }[] }) {
  return <div className="h-56"><ResponsiveContainer width="100%" height="100%"><BarChart data={data}><XAxis dataKey="day" tickFormatter={(d: string) => d.slice(5)} tickLine={false} axisLine={false} fontSize={11} interval={4} /><YAxis allowDecimals={false} width={28} tickLine={false} axisLine={false} fontSize={11} /><Tooltip /><Bar dataKey="n" name="Registrations" fill="#6a5aa6" radius={[3, 3, 0, 0]} /></BarChart></ResponsiveContainer></div>;
}

export function SeedButton() {
  const { act, pending, Msg } = useAct();
  return <div className="space-y-2"><button disabled={pending} onClick={() => act(seedContentAction)} className="btn btn-line !min-h-10 text-sm">Import starter articles</button><Msg /></div>;
}

type ArticleForm = { originalSlug?: string; title: string; slug: string; description: string; category: string; tags: string; body: string; author: string; reviewer: string; reviewStatus: "pending" | "reviewed"; reviewedAt: string; status: "draft" | "published" | "archived"; image: string; references: string };
export function ArticleEditor({ initial }: { initial?: ArticleForm }) {
  const { act, pending, Msg, router } = useAct();
  const [f, setF] = useState<ArticleForm>(initial ?? { title: "", slug: "", description: "", category: CATEGORIES[0], tags: "", body: "## Heading\nWrite here…", author: "", reviewer: "", reviewStatus: "pending", reviewedAt: "", status: "draft", image: "", references: "" });
  const set = <K extends keyof ArticleForm>(k: K, v: ArticleForm[K]) => setF((p) => ({ ...p, [k]: v }));
  return (
    <form className="grid gap-5 lg:grid-cols-[1fr_320px]" onSubmit={(e) => { e.preventDefault(); act(() => saveArticleAction(f), (slug) => { if (!initial && slug) router.push(`/admin/articles/${slug}`); }); }}>
      <div className="space-y-5 rounded-2xl bg-white p-6">
        <Field label="Title" id="at"><input id="at" className="field" required value={f.title} onChange={(e) => set("title", e.target.value)} /></Field>
        <Field label="Description (search snippet)" id="ad"><textarea id="ad" rows={2} className="field" required value={f.description} onChange={(e) => set("description", e.target.value)} /></Field>
        <Field label="Body" id="ab" hint="Supports ## headings, ### subheadings, '- ' bullets, **bold** and [text](https://link)."><textarea id="ab" rows={22} className="field font-mono text-sm" required value={f.body} onChange={(e) => set("body", e.target.value)} /></Field>
        <Field label="References" id="ar" hint="One per line: Title | Organisation | https://url (required to publish)."><textarea id="ar" rows={5} className="field font-mono text-sm" value={f.references} onChange={(e) => set("references", e.target.value)} /></Field>
      </div>
      <div className="space-y-4 self-start rounded-2xl bg-white p-6">
        <Field label="Status" id="as"><select id="as" className="field" value={f.status} onChange={(e) => set("status", e.target.value as ArticleForm["status"])}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></Field>
        <Field label="Category" id="ac"><select id="ac" className="field" value={f.category} onChange={(e) => set("category", e.target.value)}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
        <Field label="URL slug" id="asl" hint="Leave blank to generate from the title."><input id="asl" className="field" value={f.slug} onChange={(e) => set("slug", e.target.value)} disabled={Boolean(initial)} /></Field>
        <Field label="Tags (comma separated)" id="atg"><input id="atg" className="field" value={f.tags} onChange={(e) => set("tags", e.target.value)} /></Field>
        <Field label="Cover image" id="ai"><select id="ai" className="field" value={f.image} onChange={(e) => set("image", e.target.value)}><option value="">Default</option>{Object.keys(IMG).map((k) => <option key={k}>{k}</option>)}</select></Field>
        <fieldset className="space-y-3 rounded-xl bg-paper p-4"><legend className="eyebrow px-1">Medical review</legend>
          <Field label="Review status" id="ars"><select id="ars" className="field" value={f.reviewStatus} onChange={(e) => set("reviewStatus", e.target.value as "pending" | "reviewed")}><option value="pending">Editorial review (awaiting clinician)</option><option value="reviewed">Clinically reviewed</option></select></Field>
          <Field label="Reviewer name & credentials" id="arv"><input id="arv" className="field" value={f.reviewer} onChange={(e) => set("reviewer", e.target.value)} placeholder="Only if a real clinician reviewed" /></Field>
          <Field label="Last reviewed" id="ard"><input id="ard" type="date" className="field" value={f.reviewedAt} onChange={(e) => set("reviewedAt", e.target.value)} /></Field></fieldset>
        <Field label="Author" id="aa"><input id="aa" className="field" value={f.author} onChange={(e) => set("author", e.target.value)} placeholder="Editorial team" /></Field>
        <Msg />
        <button disabled={pending} className="btn btn-ink w-full">Save article</button>
        {initial && <Link href={`/discover/articles/${initial.slug}`} className="block text-center text-sm font-semibold underline">View on site</Link>}
      </div>
    </form>
  );
}

export function ArticleStatusButtons({ slug, status }: { slug: string; status: string }) {
  const { act, pending } = useAct();
  return <div className="flex gap-1.5">{status !== "published" && <button disabled={pending} onClick={() => act(() => setArticleStatusAction(slug, "published"))} className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-bone">Publish</button>}{status === "published" && <button disabled={pending} onClick={() => act(() => setArticleStatusAction(slug, "draft"))} className="rounded-full border border-ink/25 px-3 py-1 text-xs font-bold">Unpublish</button>}{status !== "archived" && <button disabled={pending} onClick={() => act(() => setArticleStatusAction(slug, "archived"))} className="rounded-full border border-ink/25 px-3 py-1 text-xs font-bold">Archive</button>}</div>;
}

type FacForm = { id?: string; name: string; type: string; province: string; district: string; address: string; phone: string; website: string; services: string[]; lat: string; lon: string; verified: boolean };
export function FacilityEditor({ initial, onDone }: { initial?: FacForm; onDone?: () => void }) {
  const { act, pending, Msg } = useAct();
  const [f, setF] = useState<FacForm>(initial ?? { name: "", type: "maternity_hospital", province: "Bagmati", district: "Kathmandu", address: "", phone: "", website: "", services: [], lat: "", lon: "", verified: false });
  const set = <K extends keyof FacForm>(k: K, v: FacForm[K]) => setF((p) => ({ ...p, [k]: v }));
  return (
    <form className="grid gap-4 rounded-2xl bg-white p-6 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); act(() => saveFacilityAction({ ...f, lat: Number(f.lat), lon: Number(f.lon) }), () => { if (!initial) setF({ ...f, name: "", address: "", phone: "", website: "", lat: "", lon: "", services: [], verified: false }); onDone?.(); }); }}>
      <h2 className="font-display text-2xl sm:col-span-2">{initial ? "Edit facility" : "Add facility"}</h2>
      <div className="sm:col-span-2"><Field label="Name" id="fn"><input id="fn" className="field" required value={f.name} onChange={(e) => set("name", e.target.value)} /></Field></div>
      <Field label="Type" id="ft"><select id="ft" className="field" value={f.type} onChange={(e) => set("type", e.target.value)}>{Object.entries(FACILITY_TYPES).map(([k, v]) => <option key={k} value={k}>{v.en}</option>)}</select></Field>
      <Field label="Province" id="fp"><select id="fp" className="field" value={f.province} onChange={(e) => setF({ ...f, province: e.target.value, district: PROVINCES[e.target.value].districts[0] })}>{Object.keys(PROVINCES).map((p) => <option key={p}>{p}</option>)}</select></Field>
      <Field label="District" id="fd"><select id="fd" className="field" value={f.district} onChange={(e) => set("district", e.target.value)}>{PROVINCES[f.province].districts.map((d) => <option key={d}>{d}</option>)}</select></Field>
      <Field label="Address" id="fa"><input id="fa" className="field" value={f.address} onChange={(e) => set("address", e.target.value)} /></Field>
      <Field label="Latitude" id="flat" hint="e.g. 27.7172"><input id="flat" className="field" required inputMode="decimal" value={f.lat} onChange={(e) => set("lat", e.target.value)} /></Field>
      <Field label="Longitude" id="flon" hint="e.g. 85.3240"><input id="flon" className="field" required inputMode="decimal" value={f.lon} onChange={(e) => set("lon", e.target.value)} /></Field>
      <Field label="Phone" id="fph"><input id="fph" className="field" value={f.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
      <Field label="Website" id="fw"><input id="fw" className="field" placeholder="https://" value={f.website} onChange={(e) => set("website", e.target.value)} /></Field>
      <fieldset className="sm:col-span-2"><legend className="lbl">Verified services (only tick what you have confirmed)</legend><div className="flex flex-wrap gap-2">{FACILITY_SERVICES.map((s) => { const on = f.services.includes(s); return <label key={s} className={cn("cursor-pointer rounded-full border px-3 py-1.5 text-sm font-semibold", on ? "border-ink bg-ink text-bone" : "border-ink/20")}><input type="checkbox" className="sr-only" checked={on} onChange={() => set("services", on ? f.services.filter((x) => x !== s) : [...f.services, s])} />{s}</label>; })}</div></fieldset>
      <label className="flex items-center gap-3 font-semibold sm:col-span-2"><input type="checkbox" className="size-5 accent-[#6a5aa6]" checked={f.verified} onChange={(e) => set("verified", e.target.checked)} />Details verified by our team (by phone or visit)</label>
      <div className="space-y-3 sm:col-span-2"><Msg /><div className="flex gap-3"><button disabled={pending} className="btn btn-ink">{initial ? "Save changes" : "Add facility"}</button>{onDone && <button type="button" onClick={onDone} className="btn btn-ghost">Cancel</button>}</div></div>
    </form>
  );
}

export function FacilityRow({ f }: { f: FacForm & { id: string; status: string } }) {
  const { act, pending } = useAct(); const [edit, setEdit] = useState(false);
  if (edit) return <tr><td colSpan={5} className="p-3"><FacilityEditor initial={f} onDone={() => setEdit(false)} /></td></tr>;
  return (
    <tr className="border-t border-ink/10">
      <td className="p-3"><p className="font-semibold">{f.name}</p><p className="text-xs text-slate">{f.address}</p></td>
      <td className="p-3 text-sm">{FACILITY_TYPES[f.type]?.en}</td><td className="p-3 text-sm">{f.district}, {f.province}</td>
      <td className="p-3"><span className={cn("rounded-full px-2 py-0.5 text-xs font-bold", f.status === "archived" ? "bg-ink/10" : f.verified ? "bg-lavender-soft" : "bg-butter")}>{f.status === "archived" ? "Archived" : f.verified ? "Verified" : "Unverified"}</span></td>
      <td className="p-3"><div className="flex flex-wrap gap-1.5"><button onClick={() => setEdit(true)} className="rounded-full border border-ink/25 px-3 py-1 text-xs font-bold">Edit</button>
        <button disabled={pending} onClick={() => act(() => facilityStatusAction(f.id, { verified: !f.verified }))} className="rounded-full border border-ink/25 px-3 py-1 text-xs font-bold">{f.verified ? "Unverify" : "Verify"}</button>
        <button disabled={pending} onClick={() => act(() => facilityStatusAction(f.id, { status: f.status === "archived" ? "active" : "archived" }))} className="rounded-full border border-ink/25 px-3 py-1 text-xs font-bold">{f.status === "archived" ? "Restore" : "Archive"}</button></div></td>
    </tr>
  );
}

export function UserRow({ u, self }: { u: { id: string; name: string; email: string; role: string; status: string; persona: string; createdAt: string; lastActiveAt?: string; verified: boolean }; self: boolean }) {
  const { act, pending } = useAct();
  return (
    <tr className="border-t border-ink/10">
      <td className="p-3"><p className="font-semibold">{u.name}</p><p className="text-xs text-slate">{u.email}{u.verified ? "" : " · unverified"}</p></td>
      <td className="p-3 text-sm">{u.persona.replace("_", " ")}</td>
      <td className="p-3"><label className="sr-only" htmlFor={`r-${u.id}`}>Role</label><select id={`r-${u.id}`} disabled={self || pending} value={u.role} onChange={(e) => act(() => setUserAction(u.id, { role: e.target.value as "user" }))} className="rounded-lg border border-ink/20 bg-white px-2 py-1.5 text-sm"><option value="user">User</option><option value="editor">Editor / reviewer</option><option value="admin">Administrator</option></select></td>
      <td className="p-3 text-sm num">{u.createdAt.slice(0, 10)}</td>
      <td className="p-3"><button disabled={self || pending} onClick={() => act(() => setUserAction(u.id, { status: u.status === "active" ? "suspended" : "active" }))} className={cn("rounded-full px-3 py-1 text-xs font-bold", u.status === "active" ? "border border-ink/25" : "bg-alert text-white")}>{u.status === "active" ? "Suspend" : "Reinstate"}</button></td>
    </tr>
  );
}

export function ModerationButtons({ kind, id, hidden, reportId }: { kind: "post" | "comment"; id: string; hidden: boolean; reportId?: string }) {
  const { act, pending } = useAct();
  return <div className="flex flex-wrap gap-1.5">
    <button disabled={pending} onClick={() => act(async () => { const r = await moderateAction(kind, id, !hidden); if (r.ok !== false && reportId && !hidden) await resolveReportAction(reportId, "resolved"); return r; })} className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-bone">{hidden ? "Restore" : "Remove content"}</button>
    {reportId && <button disabled={pending} onClick={() => act(() => resolveReportAction(reportId, "dismissed"))} className="rounded-full border border-ink/25 px-3 py-1 text-xs font-bold">Dismiss report</button>}
  </div>;
}

export function WeekEditor({ overrides }: { overrides: Record<number, { development?: string; mother?: string; milestone?: string }> }) {
  const { act, pending, Msg } = useAct();
  const [week, setWeek] = useState(1);
  const base = WEEKS[week - 1]; const o = overrides[week] ?? {};
  const [f, setF] = useState({ development: o.development ?? "", mother: o.mother ?? "", milestone: o.milestone ?? "" });
  const pick = (n: number) => { setWeek(n); const x = overrides[n] ?? {}; setF({ development: x.development ?? "", mother: x.mother ?? "", milestone: x.milestone ?? "" }); };
  return (
    <form className="space-y-4 rounded-2xl bg-white p-6" onSubmit={(e) => { e.preventDefault(); act(() => saveWeekAction({ week, ...f })); }}>
      <Field label="Week" id="wk"><select id="wk" className="field max-w-40" value={week} onChange={(e) => pick(Number(e.target.value))}>{WEEKS.map((w) => <option key={w.week} value={w.week}>Week {w.week}{overrides[w.week] ? " (edited)" : ""}</option>)}</select></Field>
      <Field label="Baby's development" id="wd" hint={`Leave empty to use the default: ${base.development.slice(0, 90)}…`}><textarea id="wd" rows={3} className="field" value={f.development} onChange={(e) => setF({ ...f, development: e.target.value })} /></Field>
      <Field label="Mother's body" id="wm" hint={`Default: ${base.mother.slice(0, 90)}…`}><textarea id="wm" rows={3} className="field" value={f.mother} onChange={(e) => setF({ ...f, mother: e.target.value })} /></Field>
      <Field label="Milestone" id="wms"><input id="wms" className="field" value={f.milestone} onChange={(e) => setF({ ...f, milestone: e.target.value })} /></Field>
      <Msg /><button disabled={pending} className="btn btn-ink">Save week</button>
    </form>
  );
}
