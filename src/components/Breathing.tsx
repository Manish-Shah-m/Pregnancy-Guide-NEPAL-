"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BREATHING } from "@/data/wellness";
import { cn } from "@/lib/utils";

export function Breathing() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<"Breathe in" | "Hold" | "Breathe out" | "Ready">("Ready");
  const [cycle, setCycle] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>[]>([]);
  const ex = BREATHING[idx];

  const stop = () => { timer.current.forEach(clearTimeout); timer.current = []; setRunning(false); setPhase("Ready"); setCycle(0); };
  useEffect(() => () => timer.current.forEach(clearTimeout), []);

  const start = () => {
    stop(); setRunning(true);
    let t = 0;
    for (let c = 1; c <= ex.cycles; c++) {
      timer.current.push(setTimeout(() => { setCycle(c); setPhase("Breathe in"); }, t * 1000)); t += ex.inhale;
      if (ex.hold) { timer.current.push(setTimeout(() => setPhase("Hold"), t * 1000)); t += ex.hold; }
      timer.current.push(setTimeout(() => setPhase("Breathe out"), t * 1000)); t += ex.exhale;
    }
    timer.current.push(setTimeout(() => { setRunning(false); setPhase("Ready"); setCycle(0); }, t * 1000));
  };
  const scale = phase === "Breathe in" || phase === "Hold" ? 1 : 0.55;
  const dur = phase === "Breathe in" ? ex.inhale : phase === "Breathe out" ? ex.exhale : 0.4;

  return (
    <div className="rounded-[2rem] bg-[#2a2150] p-6 text-white sm:p-10">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose an exercise">{BREATHING.map((b, i) => <button key={b.name} aria-pressed={idx === i} onClick={() => { stop(); setIdx(i); }} className={cn("min-h-10 rounded-full px-4 text-sm font-bold", idx === i ? "bg-white text-[#2a2150]" : "bg-white/10")}>{b.name}</button>)}</div>
      <div className="mt-8 grid place-items-center">
        <div className="relative grid size-56 place-items-center">
          <motion.div className="absolute inset-0 rounded-full bg-[#b7aadb]/40" animate={{ scale: reduce ? 1 : scale }} transition={{ duration: dur, ease: "easeInOut" }} />
          <motion.div className="absolute inset-8 rounded-full bg-[#b7aadb]" animate={{ scale: reduce ? 1 : scale }} transition={{ duration: dur, ease: "easeInOut" }} />
          <p className="hand relative text-3xl text-[#2a2150]" aria-live="polite">{phase}</p>
        </div>
        <p className="mt-6 max-w-md text-center text-white/80">{ex.tip}</p>
        <p className="mt-1 text-sm text-white/60 num">{ex.inhale}s in{ex.hold ? ` · ${ex.hold}s hold` : ""} · {ex.exhale}s out · {ex.cycles} rounds{running ? ` (round ${cycle})` : ""}</p>
        <button onClick={running ? stop : start} className="btn btn-primary mt-5">{running ? "Stop" : "Begin"}</button>
      </div>
    </div>
  );
}
