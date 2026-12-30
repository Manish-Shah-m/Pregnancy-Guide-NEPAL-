"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle } from "lucide-react";
import type { DevStage } from "@/data/baby";
import { cn } from "@/lib/utils";

export function StageTabs({ stages }: { stages: DevStage[] }) {
  const [i, setI] = useState(0);
  const s = stages[i];
  const cols: [string, string[]][] = [["Physical", s.physical], ["Thinking & learning", s.cognitive], ["Communication", s.communication], ["Social & emotional", s.social]];
  return (
    <div>
      <div role="tablist" aria-label="Age stage" className="scrollx flex gap-2">
        {stages.map((st, idx) => <button key={st.id} role="tab" aria-selected={i === idx} onClick={() => setI(idx)} className={cn("min-h-12 shrink-0 rounded-full border-2 px-5 font-display text-lg", i === idx ? "border-ink bg-ink text-bone" : "border-ink/15")}>{st.label}</button>)}
      </div>
      <div className="mt-2 flex gap-1" aria-hidden>{stages.map((_, idx) => <span key={idx} className={cn("h-1.5 flex-1 rounded-full", idx <= i ? "bg-[var(--accent)]" : "bg-ink/10")} />)}</div>
      <AnimatePresence mode="wait">
        <motion.div key={s.id} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mt-10">
          <div className="grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2">
            {cols.map(([h, items]) => <section key={h} className="bg-[var(--surface)] p-7"><h3 className="font-display text-2xl">{h}</h3><ul className="mt-3 space-y-2">{items.map((x) => <li key={x} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />{x}</li>)}</ul></section>)}
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <section><h3 className="font-display text-2xl">Play together</h3><ul className="mt-3 space-y-2">{s.activities.map((x) => <li key={x} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />{x}</li>)}</ul></section>
            <section className="rounded-2xl border-2 border-coral bg-coral-soft/50 p-6"><h3 className="flex items-center gap-2 font-display text-2xl"><AlertTriangle className="text-coral-deep" aria-hidden />Talk to a health worker if</h3><ul className="mt-3 space-y-2 text-sm">{s.seek.map((x) => <li key={x}>• {x}</li>)}</ul><p className="mt-3 text-xs text-ink-2">Milestones are not rigid deadlines. Many healthy babies reach them earlier or later.</p></section>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
