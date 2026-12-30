"use client";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { MOODS, moodMeta } from "@/data/wellness";
import { cn, fmtDate } from "@/lib/utils";
import { todayKey } from "@/lib/pregnancy";
import { JournalComposer, MoodDot } from "./DiaryWrite";
import { useI18n } from "./I18nProvider";
import type { Journal, Mood } from "@/lib/queries";

export function DiaryPages({ entries, moods }: { entries: Journal[]; moods: Mood[] }) {
  const { lang, t } = useI18n();
  const [view, setView] = useState<"timeline" | "calendar">("timeline");
  const [q, setQ] = useState("");
  const [mf, setMf] = useState("");
  const [month, setMonth] = useState(todayKey().slice(0, 7));
  const [openId, setOpenId] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [dayFilter, setDayFilter] = useState<string | null>(null);

  const filtered = useMemo(() => entries.filter((e) => {
    if (mf && e.mood !== mf) return false;
    if (dayFilter && e.dayKey !== dayFilter) return false;
    if (view === "timeline" && !q && !dayFilter && !e.dayKey.startsWith(month) && !mf) return false;
    if (q && !(e.title + " " + e.body).toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  }), [entries, q, mf, month, view, dayFilter]);

  const [y, mo] = month.split("-").map(Number);
  const lead = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay();
  const dim = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: dim }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`)];
  const dayMood = (k: string) => { const m = moods.find((x) => x.dayKey === k)?.mood ?? entries.find((x) => x.dayKey === k)?.mood; return m; };
  const dayCount = (k: string) => entries.filter((x) => x.dayKey === k).length;
  const shift = (n: number) => { setMonth(new Date(Date.UTC(y, mo - 1 + n, 1)).toISOString().slice(0, 7)); setDayFilter(null); };
  const open = entries.find((e) => e._id === openId);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <div role="tablist" className="inline-flex rounded-full bg-white/70 p-1">{(["timeline", "calendar"] as const).map((v) => <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)} className={cn("min-h-10 rounded-full px-4 text-sm font-bold capitalize", view === v ? "bg-[#2a2150] text-white" : "text-[#5f4488]")}>{v}</button>)}</div>
          <div className="flex items-center gap-1"><button aria-label="Previous month" onClick={() => shift(-1)} className="grid size-10 place-items-center rounded-full bg-white/70"><ChevronLeft size={18} /></button><span className="hand min-w-36 text-center text-2xl">{fmtDate(`${month}-01`, lang, { month: "long", year: "numeric" })}</span><button aria-label="Next month" onClick={() => shift(1)} className="grid size-10 place-items-center rounded-full bg-white/70"><ChevronRight size={18} /></button></div>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate" aria-hidden /><label htmlFor="dq" className="sr-only">Search your pages</label><input id="dq" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your pages" className="field !pl-9" /></div>
          <div><label htmlFor="dm" className="sr-only">Filter by mood</label><select id="dm" value={mf} onChange={(e) => setMf(e.target.value)} className="field"><option value="">All moods</option>{MOODS.map((m) => <option key={m.key} value={m.key}>{t(`mood.${m.key}`)}</option>)}</select></div>
        </div>

        {view === "calendar" && (
          <div className="mt-5 rounded-3xl bg-white/70 p-4">
            <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-bold text-[#5f4488]" aria-hidden>{["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i}>{d}</div>)}</div>
            <div className="mt-1.5 grid grid-cols-7 gap-1.5">{cells.map((c, i) => { if (!c) return <div key={`e${i}`} />; const mm = moodMeta(dayMood(c)); const n = dayCount(c);
              return <button key={c} onClick={() => setDayFilter(dayFilter === c ? null : c)} aria-pressed={dayFilter === c} aria-label={`${fmtDate(c, lang, { day: "numeric", month: "long" })}${mm ? `, felt ${t(`mood.${mm.key}`)}` : ""}${n ? `, ${n} page${n > 1 ? "s" : ""}` : ""}`}
                className={cn("relative aspect-square rounded-full text-sm font-bold num", dayFilter === c && "ring-[3px] ring-[#2a2150]", c === todayKey() && !mm && "border-2 border-[#5f4488]")} style={{ background: mm?.color ?? "rgba(255,255,255,.7)", color: mm?.ink ?? "#2a2150" }}>{Number(c.slice(8))}{n > 0 && <span className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-[#2a2150]" />}</button>; })}</div>
            <p className="mt-3 text-xs text-[#5f4488]">Each day takes the colour of how you felt. Tap a day to read its pages.</p>
          </div>
        )}

        <ul className="mt-5 space-y-3">
          {filtered.map((e) => (
            <li key={e._id}>
              <button onClick={() => { setOpenId(e._id); setEditing(false); }} aria-current={openId === e._id} className={cn("w-full rounded-2xl border bg-[#fbf6ec] p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md", openId === e._id ? "border-[#5f4488] shadow-md" : "border-transparent")}>
                <span className="flex items-center gap-2 text-xs font-bold text-[#5f4488]"><MoodDot mood={e.mood} />{fmtDate(e.at, lang, { weekday: "short", day: "numeric", month: "short" })}{e.mood && <span>· {t(`mood.${e.mood}`)}</span>}</span>
                <span className="hand mt-1 block text-2xl leading-tight text-[#2a2150]">{e.title || e.body.slice(0, 40)}</span>
                <span className="mt-1 line-clamp-2 block text-sm text-ink-2">{e.body}</span>
              </button>
            </li>
          ))}
          {filtered.length === 0 && <li className="rounded-2xl bg-white/60 p-6 text-center text-[#5f4488]"><span className="hand text-2xl">No pages here yet.</span><br />{q || mf || dayFilter ? "Try clearing your search or filters." : "When you write, your pages will gather in this notebook."}</li>}
        </ul>
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        {open ? (editing ? <JournalComposer entry={open} onDone={() => setEditing(false)} autoFocus /> : (
          <article className="paper paper-margin rounded-sm p-6 pl-12 shadow-[0_30px_60px_-30px_rgba(42,33,80,.55)] sm:p-8 sm:pl-14">
            <p className="hand text-3xl text-rose-deep">{fmtDate(open.at, lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
            <p className="mt-1 flex items-center gap-2 text-sm font-bold text-[#5f4488]">{open.mood ? <><MoodDot mood={open.mood} size={14} />{t(`mood.${open.mood}`)}</> : "No mood noted"}<span className="font-normal">· {fmtDate(open.at, lang, { hour: "2-digit", minute: "2-digit" })}</span></p>
            {open.title && <h2 className="hand mt-3 text-4xl font-bold leading-[36px] text-[#2a2150]">{open.title}</h2>}
            <p className="diary-text mt-3 whitespace-pre-wrap">{open.body}</p>
            <button onClick={() => setEditing(true)} className="btn btn-ink mt-6">Edit this page</button>
          </article>
        )) : (
          <div className="paper rounded-sm p-10 text-center text-[#5f4488]"><p className="hand text-3xl">Choose a page to read it again.</p><p className="mt-2 text-sm">Entries are private and stored encrypted.</p></div>
        )}
      </div>
    </div>
  );
}
