"use client";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { Check, ChevronDown, Plus, X } from "lucide-react";
import { MEALS, SLOTS, TRIMESTER_FOCUS, type Diet, type Slot } from "@/data/nutrition";
import { getMealPlanAction, setMealAction, toggleMealDoneAction } from "@/actions/health";
import { cn } from "@/lib/utils";
import { todayKey } from "@/lib/pregnancy";
import { useI18n } from "./I18nProvider";

type Item = { slot: string; mealId: string; done: boolean };
const DIETS: { k: Diet; l: string }[] = [{ k: "veg", l: "Vegetarian" }, { k: "egg", l: "Vegetarian + eggs" }, { k: "nonveg", l: "Non-vegetarian" }];

export function NutritionPlanner({ loggedIn, defaultDiet, defaultTrimester, initialPlan }: { loggedIn: boolean; defaultDiet: Diet; defaultTrimester: 1 | 2 | 3; initialPlan: Item[] }) {
  const { lang } = useI18n();
  const [diet, setDiet] = useState<Diet>(defaultDiet);
  const [tri, setTri] = useState<1 | 2 | 3>(defaultTrimester);
  const [slot, setSlot] = useState<Slot>("breakfast");
  const [date, setDate] = useState(todayKey());
  const [plan, setPlan] = useState<Item[]>(initialPlan);
  const [open, setOpen] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const [pending, start] = useTransition();

  useEffect(() => {
    if (!loggedIn) return;
    if (date === todayKey()) { setPlan(initialPlan); return; }
    getMealPlanAction(date).then(setPlan);
  }, [date, loggedIn, initialPlan]);

  const meals = MEALS.filter((m) => m.slot === slot && m.diets.includes(diet) && (!m.trimesters || m.trimesters.includes(tri)));
  const chosen = (s: string) => plan.find((i) => i.slot === s);
  const select = (mealId: string) => {
    if (!loggedIn) { setErr("Sign in to save a meal plan."); return; }
    setErr("");
    const was = chosen(slot)?.mealId === mealId;
    setPlan((p) => [...p.filter((i) => i.slot !== slot), ...(was ? [] : [{ slot, mealId, done: false }])]);
    start(async () => { const r = await setMealAction(date, slot, was ? "" : mealId); if (!r.ok) setErr(r.error ?? ""); });
  };
  const toggle = (s: string) => {
    setPlan((p) => p.map((i) => (i.slot === s ? { ...i, done: !i.done } : i)));
    start(async () => { const r = await toggleMealDoneAction(date, s); if (!r.ok) setErr(r.error ?? ""); });
  };
  const doneCount = plan.filter((i) => i.done).length;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div role="group" aria-label="Dietary preference" className="inline-flex rounded-full bg-ink/5 p-1">
            {DIETS.map((d) => <button key={d.k} aria-pressed={diet === d.k} onClick={() => setDiet(d.k)} className={cn("min-h-10 rounded-full px-4 text-sm font-semibold", diet === d.k ? "bg-ink text-bone" : "text-ink-2")}>{d.l}</button>)}
          </div>
          <div role="group" aria-label="Trimester" className="inline-flex rounded-full bg-ink/5 p-1">
            {([1, 2, 3] as const).map((n) => <button key={n} aria-pressed={tri === n} onClick={() => setTri(n)} className={cn("min-h-10 rounded-full px-4 text-sm font-semibold", tri === n ? "bg-[#4c6fb0] text-white" : "text-ink-2")}>Trimester {n}</button>)}
          </div>
        </div>
        <div className="mt-6 rounded-2xl border border-[#4c6fb0]/30 bg-[#e8eef9] p-5"><h3 className="font-display text-xl">{TRIMESTER_FOCUS[tri].title}</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">{TRIMESTER_FOCUS[tri].points.map((p) => <li key={p}>{p}</li>)}</ul></div>

        <div role="tablist" aria-label="Meal type" className="scrollx mt-8 flex gap-2 border-b border-ink/10">
          {SLOTS.map((s) => <button key={s.key} role="tab" aria-selected={slot === s.key} onClick={() => setSlot(s.key)} className={cn("relative shrink-0 px-4 py-3 font-semibold", slot === s.key ? "text-ink" : "text-slate")}>{lang === "ne" ? s.ne : s.label}{chosen(s.key) && <Check size={14} className="ml-1.5 inline text-[#2f4d8a]" aria-label="planned" />}{slot === s.key && <span className="absolute inset-x-2 bottom-0 h-[3px] rounded-t bg-[#4c6fb0]" />}</button>)}
        </div>
        <ul className="mt-5 space-y-3" role="tabpanel">
          {meals.map((m) => {
            const isOpen = open === m.id; const picked = chosen(slot)?.mealId === m.id;
            return (
              <li key={m.id} className={cn("rounded-2xl border bg-white", picked ? "border-[#4c6fb0] ring-2 ring-[#4c6fb0]/20" : "border-ink/10")}>
                <div className="flex items-center gap-3 p-4">
                  <button className="flex flex-1 items-start gap-3 text-left" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : m.id)}>
                    <ChevronDown size={18} className={cn("mt-1 shrink-0 transition", isOpen && "rotate-180")} aria-hidden />
                    <span><span className="block font-display text-xl leading-snug">{lang === "ne" ? m.ne : m.name}</span><span className="block text-sm text-slate">{lang === "ne" ? m.name : m.ne}</span><span className="mt-1 block text-sm text-ink-2">{m.description}</span></span>
                  </button>
                  <button onClick={() => select(m.id)} disabled={pending} className={cn("btn !min-h-10 !px-4 shrink-0 text-sm", picked ? "bg-[#4c6fb0] text-white" : "btn-line")} aria-pressed={picked}>{picked ? <><Check size={16} aria-hidden />Planned</> : <><Plus size={16} aria-hidden />Plan</>}</button>
                </div>
                {isOpen && (
                  <div className="grid gap-6 border-t border-ink/10 p-5 text-sm sm:grid-cols-2">
                    <div><h4 className="eyebrow">Ingredients</h4><ul className="mt-2 list-disc space-y-1 pl-5">{m.ingredients.map((i) => <li key={i}>{i}</li>)}</ul></div>
                    <div><h4 className="eyebrow">Preparation</h4><ol className="mt-2 list-decimal space-y-1 pl-5">{m.method.map((i) => <li key={i}>{i}</li>)}</ol></div>
                    <div className="sm:col-span-2"><p><b>Good source of:</b> {m.goodFor.join(", ")}. <span className="text-slate">(Qualitative guide; portion sizes and exact nutrient values vary.)</span></p>{m.note && <p className="mt-2 rounded-lg bg-butter/50 px-3 py-2"><b>Note:</b> {m.note}</p>}</div>
                  </div>
                )}
              </li>
            );
          })}
          {meals.length === 0 && <li className="rounded-xl bg-paper p-5 text-slate">No meals match these filters yet.</li>}
        </ul>
      </div>

      <aside className="self-start rounded-3xl bg-midnight p-6 text-paper lg:sticky lg:top-24" aria-label="My meal plan">
        <h3 className="font-display text-2xl">My day</h3>
        <label className="mt-3 block text-xs font-bold uppercase tracking-wider text-paper/60" htmlFor="plan-date">Plan for</label>
        <input id="plan-date" type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} className="field mt-1 !bg-white/10 !text-white [color-scheme:dark] !border-white/20" />
        {!loggedIn && <p className="mt-4 rounded-lg bg-white/10 p-3 text-sm">You can browse everything. <Link href="/login?next=/health/nutrition" className="font-semibold text-coral underline">Sign in</Link> to save plans and tick off meals.</p>}
        <ul className="mt-5 space-y-3">
          {SLOTS.map((s) => {
            const c = chosen(s.key); const m = MEALS.find((x) => x.id === c?.mealId);
            return (
              <li key={s.key} className="flex items-start gap-3">
                <button onClick={() => c && toggle(s.key)} disabled={!c} aria-label={c?.done ? `Mark ${s.label} as not eaten` : `Mark ${s.label} as eaten`} aria-pressed={c?.done} className={cn("mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border-2", c?.done ? "border-coral bg-coral text-midnight" : "border-white/30", !c && "opacity-40")}>{c?.done && <Check size={16} />}</button>
                <div className="min-w-0 flex-1"><p className="text-xs font-bold uppercase tracking-wider text-paper/60">{s.label}</p>{m ? <p className={cn("leading-snug", c?.done && "line-through opacity-60")}>{m.name}</p> : <button onClick={() => setSlot(s.key)} className="text-sm text-paper/60 underline">Choose a meal</button>}</div>
                {c && <button aria-label={`Remove ${s.label}`} onClick={() => { setSlot(s.key); setPlan((p) => p.filter((i) => i.slot !== s.key)); start(async () => { await setMealAction(date, s.key, ""); }); }} className="p-1 text-paper/50 hover:text-white"><X size={16} /></button>}
              </li>
            );
          })}
        </ul>
        <p className="mt-5 border-t border-white/10 pt-4 text-sm text-paper/70"><span className="num">{doneCount}</span> of 4 meals completed</p>
        {err && <p role="alert" className="mt-2 text-sm font-semibold text-coral">{err}</p>}
      </aside>
    </div>
  );
}
