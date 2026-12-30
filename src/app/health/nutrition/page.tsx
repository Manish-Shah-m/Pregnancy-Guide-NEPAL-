import type { Metadata } from "next";
import Image from "next/image";
import { Ban, CheckCircle2, Droplets, ShieldCheck } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { getMealPlan, getProfile } from "@/lib/queries";
import { computePregnancy, todayKey } from "@/lib/pregnancy";
import { IMG } from "@/lib/images";
import { FOOD_SAFETY, HYDRATION, INCLUDE, LIMIT, NUTRIENTS } from "@/data/nutrition";
import { NutritionPlanner } from "@/components/NutritionPlanner";
import { Disclaimer } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pregnancy diet in Nepal — Nepali meal planner & nutrition guide",
  description: "Trimester-by-trimester pregnancy nutrition built around dal bhat, saag, curd, eggs and seasonal fruit. Vegetarian and non-vegetarian meal ideas with ingredients and preparation.",
  alternates: { canonical: "/health/nutrition" },
};

export default async function Page() {
  const user = await getSessionUser();
  let diet: "veg" | "egg" | "nonveg" = "veg"; let tri: 1 | 2 | 3 = 1; let plan: { slot: string; mealId: string; done: boolean }[] = [];
  if (user) {
    try {
      const p = await getProfile(user._id);
      if (p) { diet = p.diet; const c = computePregnancy(p); if (c && p.status === "pregnant") tri = c.trimester; }
      plan = await getMealPlan(user._id, todayKey());
    } catch { /* planner still works for browsing */ }
  }
  return (
    <>
      <section className="bg-[#eef1f8]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
          <div><p className="eyebrow">Nutrition</p><h1 className="mt-3 font-display text-5xl leading-[1.05] sm:text-6xl">Dal, bhat, tarkari — and a little more of the right things.</h1>
            <p className="mt-5 max-w-xl text-lg text-ink-2">You don&apos;t need an expensive or foreign diet. Build on the meals you already cook: lentils, greens, milk, eggs, seasonal fruit and whole grains.</p></div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"><Image src={IMG.thali.src} alt={IMG.thali.alt} fill priority sizes="(min-width:1024px) 40vw, 95vw" className="object-cover" /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><h2 className="font-display text-3xl sm:text-4xl">Meal planner</h2><p className="mb-8 mt-2 text-ink-2">Choose your food preference, browse ideas for each meal and plan your day.</p>
        <NutritionPlanner loggedIn={Boolean(user)} defaultDiet={diet} defaultTrimester={tri} initialPlan={plan} /></section>

      <section className="bg-white"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><h2 className="font-display text-3xl sm:text-4xl">Key nutrients, in Nepali foods</h2>
        <dl className="mt-8 grid gap-x-12 md:grid-cols-2">{NUTRIENTS.map((n) => <div key={n.name} className="border-t border-ink/10 py-5"><dt className="font-display text-2xl">{n.name}</dt><dd className="mt-1 text-ink-2">{n.why}</dd><dd className="mt-1 text-sm"><b>Foods:</b> {n.foods}</dd></div>)}</dl>
        <p className="mt-4 text-sm text-slate">Iron, folic acid and calcium tablets are given through Nepal&apos;s health system. Your health worker will tell you if and how to take them. This site does not recommend doses.</p></div></section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2">
        <div className="rounded-3xl bg-[#e8eef9] p-8"><h2 className="flex items-center gap-2 font-display text-2xl"><CheckCircle2 className="text-[#2f4d8a]" aria-hidden />Foods to include</h2><ul className="mt-4 space-y-2">{INCLUDE.map((i) => <li key={i} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#4c6fb0]" />{i}</li>)}</ul></div>
        <div className="rounded-3xl bg-coral-soft p-8"><h2 className="flex items-center gap-2 font-display text-2xl"><Ban className="text-coral-deep" aria-hidden />Limit or avoid</h2><ul className="mt-4 space-y-2">{LIMIT.map((i) => <li key={i} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-coral-deep" />{i}</li>)}</ul></div>
        <div className="rounded-3xl border border-ink/10 p-8"><h2 className="flex items-center gap-2 font-display text-2xl"><ShieldCheck aria-hidden />Food safety</h2><ul className="mt-4 list-disc space-y-2 pl-5">{FOOD_SAFETY.map((i) => <li key={i}>{i}</li>)}</ul></div>
        <div className="rounded-3xl border border-ink/10 p-8"><h2 className="flex items-center gap-2 font-display text-2xl"><Droplets aria-hidden />Hydration</h2><p className="mt-4">{HYDRATION}</p></div>
        <div className="md:col-span-2"><Disclaimer>This nutrition guide is general education. It is not an individual diet plan and does not prescribe supplements. If you have diabetes, high blood pressure, anaemia, food allergies or severe nausea, ask your health worker for personal advice.</Disclaimer></div>
      </section>
    </>
  );
}
