"use client";
import { useMemo, useState } from "react";
import { Bar, BarChart, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MOODS, moodMeta } from "@/data/wellness";
import { addDays, todayKey } from "@/lib/pregnancy";
import { cn, fmtDate } from "@/lib/utils";
import { useI18n } from "./I18nProvider";

export type Moment = { dayKey: string; mood: string; at: string; factors?: string[] };

export function DiaryReflect({ moments }: { moments: Moment[] }) {
  const { lang, t } = useI18n();
  const today = todayKey();
  const [month, setMonth] = useState(today.slice(0, 7));
  const [range, setRange] = useState<"month" | "90" | "all">("month");

  const byDay = useMemo(() => { const m = new Map<string, Moment>(); [...moments].sort((a, b) => a.at.localeCompare(b.at)).forEach((x) => m.set(x.dayKey, x)); return m; }, [moments]);
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const inRange = (k: string) => range === "all" ? true : range === "month" ? k.startsWith(month) : k >= addDays(today, -90);
  const scoped = moments.filter((m) => inRange(m.dayKey));
  const counts = MOODS.map((m) => ({ key: m.key, name: t(`mood.${m.key}`), value: scoped.filter((x) => x.mood === m.key).length, color: m.color })).filter((c) => c.value > 0);
  const top = [...counts].sort((a, b) => b.value - a.value)[0];
  const factorCounts = new Map<string, number>(); scoped.forEach((m) => m.factors?.forEach((f) => factorCounts.set(f, (factorCounts.get(f) ?? 0) + 1)));
  const topFactor = [...factorCounts.entries()].sort((a, b) => b[1] - a[1])[0];

  const months = Array.from({ length: 4 }, (_, i) => { const d = new Date(Date.UTC(Number(today.slice(0, 4)), Number(today.slice(5, 7)) - 1 - (3 - i), 1)); return d.toISOString().slice(0, 7); });
  const compare = months.map((mk) => { const row: Record<string, string | number> = { month: fmtDate(`${mk}-01`, lang, { month: "short" }) }; MOODS.forEach((m) => { row[m.key] = moments.filter((x) => x.dayKey.startsWith(mk) && x.mood === m.key).length; }); return row; });
  const usedMoods = MOODS.filter((m) => compare.some((r) => (r[m.key] as number) > 0));

  const [y, mo] = month.split("-").map(Number);
  const lead = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay();
  const dim = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: dim }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`)];
  const shift = (n: number) => setMonth(new Date(Date.UTC(y, mo - 1 + n, 1)).toISOString().slice(0, 7));

  if (!moments.length) return <div className="paper rounded-sm p-10 text-center text-[#5f4488]"><p className="hand text-4xl">Your colours will appear here.</p><p className="mt-2">Check in with a mood or write a page, and this space will slowly fill with the shape of your days.</p></div>;

  return (
    <div className="space-y-10">
      <section aria-labelledby="wk" className="rounded-[2rem] bg-white/70 p-6 sm:p-8">
        <h2 id="wk" className="hand text-4xl">This past week</h2>
        <ol className="mt-5 grid grid-cols-7 gap-2 sm:gap-4">{week.map((k) => { const m = moodMeta(byDay.get(k)?.mood); return (
          <li key={k} className="text-center"><div className="mx-auto grid aspect-square w-full max-w-16 place-items-center rounded-[50%_45%_55%_50%] text-[10px] font-bold sm:text-xs" style={{ background: m?.color ?? "#ece5d8", color: m?.ink ?? "#8b8272" }}>{m ? t(`mood.${m.key}`) : "·"}</div><p className="mt-1.5 text-xs font-semibold text-[#5f4488]">{fmtDate(k, lang, { weekday: "short" })}</p></li>); })}</ol>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1"><button aria-label="Previous month" onClick={() => shift(-1)} className="grid size-10 place-items-center rounded-full bg-white/70"><ChevronLeft size={18} /></button><h2 className="hand min-w-44 text-center text-3xl">{fmtDate(`${month}-01`, lang, { month: "long", year: "numeric" })}</h2><button aria-label="Next month" onClick={() => shift(1)} className="grid size-10 place-items-center rounded-full bg-white/70"><ChevronRight size={18} /></button></div>
        <div role="group" aria-label="Range" className="inline-flex rounded-full bg-white/70 p-1">{([["month", "This month"], ["90", "90 days"], ["all", "Everything"]] as const).map(([k, l]) => <button key={k} aria-pressed={range === k} onClick={() => setRange(k)} className={cn("min-h-10 rounded-full px-4 text-sm font-bold", range === k ? "bg-[#2a2150] text-white" : "text-[#5f4488]")}>{l}</button>)}</div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="mc" className="rounded-[2rem] bg-white/70 p-6 sm:p-8"><h2 id="mc" className="hand text-3xl">The colours of the month</h2>
          <div className="mt-4 grid grid-cols-7 gap-1.5">{["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i} className="text-center text-xs font-bold text-[#5f4488]" aria-hidden>{d}</div>)}
            {cells.map((c, i) => { if (!c) return <div key={`e${i}`} />; const m = moodMeta(byDay.get(c)?.mood); return <div key={c} title={m ? t(`mood.${m.key}`) : undefined} aria-label={`${fmtDate(c, lang, { day: "numeric", month: "long" })}${m ? `: ${t(`mood.${m.key}`)}` : ""}`} className="grid aspect-square place-items-center rounded-full text-xs font-bold num" style={{ background: m?.color ?? "#efe8db", color: m?.ink ?? "#8b8272" }}>{Number(c.slice(8))}</div>; })}</div></section>

        <section aria-labelledby="md" className="rounded-[2rem] bg-white/70 p-6 sm:p-8"><h2 id="md" className="hand text-3xl">What you noticed most</h2>
          {counts.length ? (<>
            <div className="h-60"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={counts} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="90%" paddingAngle={2} stroke="none">{counts.map((c) => <Cell key={c.key} fill={c.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">{counts.map((c) => <li key={c.key} className="flex items-center gap-1.5"><span className="size-3 rounded-full" style={{ background: c.color }} />{c.name} <b className="num">{c.value}</b></li>)}</ul>
            <p className="mt-4 text-[#2a2150]">{top && <>You mentioned feeling <b>{top.name.toLowerCase()}</b> most often.</>} {topFactor && <>“{topFactor[0]}” came up the most as something behind your feelings.</>}</p>
          </>) : <p className="mt-6 text-[#5f4488]">Nothing recorded for this period yet.</p>}
        </section>
      </div>

      <section aria-labelledby="cmp" className="rounded-[2rem] bg-white/70 p-6 sm:p-8"><h2 id="cmp" className="hand text-3xl">Month by month</h2>
        <p className="text-sm text-[#5f4488]">Compare how your feelings have shifted over the last four months.</p>
        <div className="mt-4 h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={compare}><XAxis dataKey="month" tickLine={false} axisLine={false} /><YAxis allowDecimals={false} width={28} tickLine={false} axisLine={false} /><Tooltip cursor={{ fill: "rgba(95,68,136,.08)" }} /><Legend />
          {usedMoods.map((m) => <Bar key={m.key} dataKey={m.key} name={t(`mood.${m.key}`)} stackId="a" fill={m.color} radius={2} />)}</BarChart></ResponsiveContainer></div></section>

      <p className="rounded-xl bg-white/50 p-4 text-sm text-[#5f4488]">This space is for your own reflection. It does not score or diagnose how you are doing. If heavy feelings stay for more than two weeks, please speak to a health worker. You deserve support.</p>
    </div>
  );
}
