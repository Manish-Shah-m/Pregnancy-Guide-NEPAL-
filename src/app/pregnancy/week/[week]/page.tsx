import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight, HelpCircle, Leaf, Ruler, Scale, Sparkles } from "lucide-react";
import { getWeek, TRIMESTERS } from "@/data/weeks";
import { getWeekOverride, trackEvent, listArticles } from "@/lib/content";
import { WeekExplorer } from "@/components/WeekExplorer";
import { Disclaimer } from "@/components/ui";
import { SIGNS } from "@/data/safety";

type P = { params: Promise<{ week: string }> };
const valid = (w: string) => { const n = Number(w); return Number.isInteger(n) && n >= 1 && n <= 40 ? n : null; };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const n = valid((await params).week);
  if (!n) return {};
  const w = getWeek(n);
  return { title: `Pregnancy week ${n}: baby size, development & symptoms`, description: `Week ${n} of pregnancy: your baby is about the size of a ${w.size.toLowerCase()}. ${w.development.slice(0, 120)}`, alternates: { canonical: `/pregnancy/week/${n}` } };
}

export default async function Page({ params }: P) {
  const n = valid((await params).week);
  if (!n) notFound();
  const [override, related] = await Promise.all([getWeekOverride(n), listArticles({ limit: 3, category: n >= 28 ? "Maternal Health" : "Pregnancy" })]);
  void trackEvent("week_view", String(n));
  const w = getWeek(n, override);
  const tri = TRIMESTERS[w.trimester - 1];
  const faq = [
    { q: `How big is the baby at week ${n} of pregnancy?`, a: w.lengthCm ? `About ${w.lengthCm} cm and ${w.weightG ?? "under 1"} g on average (similar to a ${w.size.toLowerCase()}). Healthy babies vary.` : "At this stage the baby is not yet measurable." },
    { q: `Which symptoms are common at week ${n}?`, a: w.symptoms.join(", ") + "." },
  ];
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="relative overflow-hidden bg-midnight text-paper">
        <div aria-hidden className="absolute -right-24 -top-24 size-[420px] rounded-full bg-coral/20" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow !text-coral">{tri.title} · {tri.weeks}</p>
            <h1 className="mt-3 font-display text-6xl leading-none sm:text-8xl">Week <span className="num">{n}</span></h1>
            <p className="mt-5 max-w-xl font-display text-2xl italic text-paper/90">{w.lengthCm ? `About the size of a ${w.size.toLowerCase()}` : w.size}</p>
          </div>
          <dl className="flex gap-8 text-sm">
            {w.lengthCm && <div><dt className="flex items-center gap-1.5 text-paper/60"><Ruler size={14} aria-hidden />Length</dt><dd className="font-display text-3xl num">{w.lengthCm} cm</dd></div>}
            {w.weightG && <div><dt className="flex items-center gap-1.5 text-paper/60"><Scale size={14} aria-hidden />Weight</dt><dd className="font-display text-3xl num">{w.weightG >= 1000 ? `${(w.weightG / 1000).toFixed(2)} kg` : `${w.weightG} g`}</dd></div>}
          </dl>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-12">
          <section aria-labelledby="dev"><h2 id="dev" className="font-display text-3xl">Your baby this week</h2><p className="prose-read mt-4">{w.development}</p>
            <p className="mt-3 text-sm text-slate"><b>Organs in focus:</b> {w.organs}. {w.sizeNote} Sizes are averages.</p>
            {w.milestone && <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-butter px-4 py-1.5 text-sm font-bold text-midnight"><Sparkles size={16} aria-hidden />Milestone: {w.milestone}</p>}
          </section>
          <section aria-labelledby="mom"><h2 id="mom" className="font-display text-3xl">Your body</h2><p className="prose-read mt-4">{w.mother}</p></section>
          <div className="grid gap-8 sm:grid-cols-2">
            <section aria-labelledby="sym"><h2 id="sym" className="font-display text-2xl">Common symptoms</h2><ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-2">{w.symptoms.map((s) => <li key={s}>{s}</li>)}</ul></section>
            <section aria-labelledby="self"><h2 id="self" className="font-display text-2xl">Self-care</h2><ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-2">{w.selfCare.map((s) => <li key={s}>{s}</li>)}</ul></section>
          </div>
          <section aria-labelledby="nut" className="rounded-3xl bg-[#eef1f8] p-7">
            <h2 id="nut" className="flex items-center gap-2 font-display text-2xl"><Leaf size={22} className="text-[#2f4d8a]" aria-hidden />Nutrition this week</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-2">{w.nutrition.map((s) => <li key={s}>{s}</li>)}</ul>
            <Link href="/health/nutrition" className="mt-4 inline-flex items-center gap-1 font-semibold underline">Nepali meal ideas <ArrowRight size={16} aria-hidden /></Link>
          </section>
          {w.medical && <section aria-labelledby="med" className="rounded-3xl border-2 border-coral bg-coral-soft/50 p-7"><h2 id="med" className="flex items-center gap-2 font-display text-2xl"><AlertTriangle size={22} className="text-coral-deep" aria-hidden />Important medical consideration</h2><p className="mt-3">{w.medical}</p></section>}
          <section aria-labelledby="q"><h2 id="q" className="flex items-center gap-2 font-display text-2xl"><HelpCircle size={22} aria-hidden />Questions to ask your health worker</h2><ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-2">{w.questions.map((s) => <li key={s}>{s}</li>)}</ul></section>
          <Disclaimer />
        </div>
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-ink p-6 text-paper"><h2 className="font-display text-xl">Go to hospital immediately if you have</h2>
            <ul className="mt-3 space-y-1.5 text-sm">{SIGNS.filter((s) => s.immediate).slice(0, 6).map((s) => <li key={s.id} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" />{s.en}</li>)}</ul>
            <Link href="/health/safety" className="mt-4 inline-block text-sm font-semibold text-coral underline">All warning signs · Ambulance 102</Link>
          </div>
          {related.items.length > 0 && <div><h2 className="font-display text-xl">Related reading</h2><ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">{related.items.map((a) => <li key={a.slug}><Link href={`/discover/articles/${a.slug}`} className="block py-3 font-semibold hover:underline">{a.title}</Link></li>)}</ul></div>}
        </aside>
      </div>

      <nav aria-label="Week navigation" className="border-t border-ink/10 bg-paper">
        <div className="mx-auto flex max-w-7xl justify-between px-4 py-6 sm:px-6">
          {n > 1 ? <Link href={`/pregnancy/week/${n - 1}`} className="btn btn-line"><ArrowLeft size={18} aria-hidden />Week {n - 1}</Link> : <span />}
          {n < 40 ? <Link href={`/pregnancy/week/${n + 1}`} className="btn btn-ink">Week {n + 1}<ArrowRight size={18} aria-hidden /></Link> : <span />}
        </div>
      </nav>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6"><h2 className="font-display text-2xl">Jump to another week</h2><div className="mt-6"><WeekExplorer initial={n} /></div></section>
    </article>
  );
}
