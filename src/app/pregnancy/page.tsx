import type { Metadata } from "next";
import Link from "next/link";
import { WeekExplorer } from "@/components/WeekExplorer";
import { TrackerForm } from "@/components/TrackerForm";
import { TRIMESTERS, WEEKS } from "@/data/weeks";
import { Disclaimer } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pregnancy week by week — due date calculator & baby development",
  description: "Calculate your due date and explore all 40 weeks of pregnancy: baby's development and size, your body, symptoms, nutrition and questions for your health worker.",
  alternates: { canonical: "/pregnancy" },
};

export default function Page() {
  return (
    <>
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <p className="eyebrow">Pregnancy timeline</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl leading-[1.05] sm:text-6xl">Forty weeks, one at a time.</h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-2">Explore how your baby grows and what to expect each week. Calculate your due date below. Nothing you type here is saved unless you create an account.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl">Due date &amp; week calculator</h2>
        <div className="mt-8"><TrackerForm /></div>
      </section>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl">Explore the timeline</h2>
          <div className="mt-10"><WeekExplorer initial={8} /></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl">Three trimesters</h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-ink/10 md:grid-cols-3">
          {TRIMESTERS.map((t) => (
            <div key={t.n} className="bg-bone p-7">
              <p className="font-display text-7xl text-coral num">{t.n}</p>
              <h3 className="mt-2 font-display text-2xl">{t.title}</h3>
              <p className="eyebrow mt-1">{t.weeks}</p>
              <p className="mt-3 text-ink-2">{t.blurb}</p>
              <ul className="scrollx mt-5 flex flex-wrap gap-1.5">
                {WEEKS.filter((w) => w.week >= t.range[0] && w.week <= t.range[1]).map((w) => <li key={w.week}><Link href={`/pregnancy/week/${w.week}`} className="grid size-9 place-items-center rounded-full border border-ink/15 text-sm font-semibold num hover:bg-ink hover:text-bone" aria-label={`Week ${w.week}`}>{w.week}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8"><Disclaimer /></div>
      </section>
    </>
  );
}
