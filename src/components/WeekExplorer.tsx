"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Ruler, Scale } from "lucide-react";
import { TRIMESTERS, WEEKS, trimesterOf } from "@/data/weeks";
import { cn } from "@/lib/utils";

const TRI_COLOR = { 1: "#cf8f93", 2: "#b7aadb", 3: "#ea7458" } as const;

function SizeVisual({ week }: { week: number }) {
  const max = 51.2;
  const len = WEEKS[week - 1].lengthCm ?? 0.15;
  const rel = Math.sqrt(len / max);
  const d = 40 + rel * 150;
  return (
    <svg viewBox="0 0 220 220" className="mx-auto w-full max-w-[220px]" role="img" aria-label={`Relative size of the baby at week ${week} compared with week 40`}>
      <circle cx="110" cy="110" r="100" fill="none" stroke="currentColor" strokeOpacity=".18" strokeDasharray="3 6" />
      <text x="110" y="20" textAnchor="middle" fontSize="9" fill="currentColor" opacity=".55">week 40</text>
      <motion.circle cx="110" cy="112" fill={TRI_COLOR[trimesterOf(week)]} initial={false} animate={{ r: d / 2 }} transition={{ type: "spring", stiffness: 120, damping: 18 }} />
      <motion.ellipse cx="110" cy="112" rx="0" fill="#fcfaf6" fillOpacity=".5" initial={false} animate={{ rx: d / 7, ry: d / 5 }} transition={{ type: "spring", stiffness: 120, damping: 18 }} />
    </svg>
  );
}

export function WeekExplorer({ initial = 12, compact = false, current }: { initial?: number; compact?: boolean; current?: number }) {
  const [week, setWeek] = useState(Math.min(40, Math.max(1, initial)));
  const strip = useRef<HTMLDivElement>(null);
  const w = WEEKS[week - 1];
  const tri = trimesterOf(week);
  const go = (n: number) => setWeek(Math.min(40, Math.max(1, n)));
  return (
    <div className={cn(compact ? "" : "")}>
      <div className="mb-4 grid grid-cols-3 gap-1 text-xs font-bold uppercase tracking-wider" aria-hidden>
        {TRIMESTERS.map((t) => (
          <div key={t.n} className="rounded-t-md px-2 py-1.5 text-center" style={{ background: TRI_COLOR[t.n as 1 | 2 | 3] + (tri === t.n ? "" : "55"), color: tri === t.n ? "#0b1330" : "#16224a" }}>
            T{t.n}<span className="hidden sm:inline"> · {t.weeks}</span>
          </div>
        ))}
      </div>
      <div ref={strip} className="flex h-28 items-end gap-[3px]" role="group" aria-label="Choose a pregnancy week">
        {WEEKS.map((x) => {
          const h = 14 + ((x.lengthCm ?? 0.5) / 51.2) * 86;
          const active = x.week === week;
          return (
            <button key={x.week} onClick={() => setWeek(x.week)} aria-label={`Week ${x.week}${current === x.week ? " (you are here)" : ""}`} aria-pressed={active}
              className="group relative flex h-full flex-1 items-end focus-visible:z-10">
              <motion.span className="block w-full rounded-t-sm" style={{ background: TRI_COLOR[trimesterOf(x.week)], opacity: active ? 1 : 0.42 }} initial={{ height: 0 }} whileInView={{ height: h }} viewport={{ once: true }} transition={{ delay: x.week * 0.012, duration: 0.5 }} />
              {current === x.week && <span className="absolute -top-3 left-1/2 size-2 -translate-x-1/2 rounded-full bg-ink" />}
              {active && <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[11px] font-bold num">{x.week}</span>}
            </button>
          );
        })}
      </div>
      <input type="range" min={1} max={40} value={week} onChange={(e) => go(Number(e.target.value))} aria-label="Pregnancy week" className="mt-8 w-full accent-[#16224a]" />

      <div className={cn("mt-6 grid gap-8", compact ? "md:grid-cols-[220px_1fr]" : "md:grid-cols-[260px_1fr]")}>
        <div className="text-ink"><SizeVisual week={week} /></div>
        <div aria-live="polite">
          <div className="flex items-center gap-3">
            <button onClick={() => go(week - 1)} className="grid size-10 place-items-center rounded-full border border-ink/20 hover:bg-ink hover:text-bone" aria-label="Previous week"><ChevronLeft size={18} /></button>
            <h3 className="font-display text-4xl leading-none sm:text-5xl">Week <span className="num">{week}</span></h3>
            <button onClick={() => go(week + 1)} className="grid size-10 place-items-center rounded-full border border-ink/20 hover:bg-ink hover:text-bone" aria-label="Next week"><ChevronRight size={18} /></button>
          </div>
          <p className="mt-3 font-display text-2xl italic text-coral-deep">{w.lengthCm ? `About the size of a ${w.size.toLowerCase()}` : w.size}</p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-ink-2">
            {w.lengthCm && <span className="flex items-center gap-1.5"><Ruler size={16} aria-hidden /> <span className="num">{w.lengthCm} cm</span></span>}
            {w.weightG && <span className="flex items-center gap-1.5"><Scale size={16} aria-hidden /> <span className="num">{w.weightG >= 1000 ? `${(w.weightG / 1000).toFixed(2)} kg` : `${w.weightG} g`}</span></span>}
            <span className="rounded-full bg-ink/5 px-2.5 py-0.5">{TRIMESTERS[tri - 1].title}</span>
          </div>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">{w.development}</p>
          {w.milestone && <p className="mt-3 inline-block rounded-full bg-butter px-3 py-1 text-sm font-bold text-midnight">Milestone: {w.milestone}</p>}
          <div className="mt-6"><Link href={`/pregnancy/week/${week}`} className="btn btn-ink">Read week {week} in full <ArrowRight size={18} aria-hidden /></Link></div>
        </div>
      </div>
    </div>
  );
}
