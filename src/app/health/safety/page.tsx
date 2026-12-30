import type { Metadata } from "next";
import { Phone, Siren } from "lucide-react";
import { getT } from "@/lib/i18n-server";
import { SIGNS, NEWBORN_DANGER, POSTPARTUM_SIGNS } from "@/data/safety";
import { CONTACTS_VERIFIED_ON, EMERGENCY_CONTACTS, MENTAL_CONTACTS } from "@/lib/nepal";
import { fmtDate } from "@/lib/utils";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pregnancy warning signs — when to go to hospital in Nepal",
  description: "Bleeding, severe headache, blurred vision, reduced baby movements and other pregnancy danger signs: what they may mean and what to do. Emergency numbers for Nepal.",
  alternates: { canonical: "/health/safety" },
};

export default async function Page() {
  const { t, lang } = await getT();
  const faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: SIGNS.map((s) => ({ "@type": "Question", name: `What should I do about ${s.en.toLowerCase()} in pregnancy?`, acceptedAnswer: { "@type": "Answer", text: s.action } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <section className="bg-coral text-midnight">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em]"><Siren size={16} aria-hidden />{lang === "ne" ? "आपतकालीन मार्गदर्शन" : "Emergency guidance"}</p>
            <h1 className="mt-3 font-display text-5xl leading-[1.05] sm:text-6xl">{t("safety.title")}</h1>
            <p className="mt-4 max-w-xl text-lg font-medium">{t("safety.emergency")}</p></div>
          <div className="rounded-3xl bg-midnight p-6 text-paper" role="region" aria-label="Emergency numbers">
            <h2 className="font-display text-2xl text-coral">{lang === "ne" ? "अहिले सम्पर्क गर्नुहोस्" : "Call now"}</h2>
            <ul className="mt-4 space-y-2">{EMERGENCY_CONTACTS.map((c) => <li key={c.number}><a href={`tel:${c.number}`} className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 hover:bg-white/20"><span className="flex items-center gap-2"><Phone size={16} aria-hidden />{c.label}</span><b className="num font-display text-2xl text-coral">{c.number}</b></a></li>)}</ul>
            <p className="mt-3 text-xs text-paper/60">Numbers checked {fmtDate(CONTACTS_VERIFIED_ON, lang)}. Free from most mobile networks; availability can change.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <p className="rounded-xl bg-sand/50 px-4 py-3 text-sm">This page helps you recognise warning signs. It does not diagnose and there is no questionnaire to complete: <b>if you notice any of these, go to a health facility without delay.</b></p>
        <ul className="mt-10 space-y-4">
          {SIGNS.map((s, i) => (
            <li key={s.id}>
              <details className="group rounded-2xl border border-ink/15 bg-white open:border-coral open:shadow-lg" open={i < 2}>
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5">
                  <span className="font-display text-3xl text-coral num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1"><span className="block font-display text-xl sm:text-2xl">{lang === "ne" ? s.ne : s.en}</span><span lang={lang === "ne" ? "en" : "ne"} className="block text-sm text-slate">{lang === "ne" ? s.en : s.ne}</span></span>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${s.immediate ? "bg-alert text-white" : "bg-butter text-midnight"}`}>{s.immediate ? (lang === "ne" ? "तुरुन्त" : "Go now") : (lang === "ne" ? "आजै" : "Same day")}</span>
                </summary>
                <dl className="grid gap-5 border-t border-ink/10 p-5 sm:grid-cols-3">
                  <div><dt className="eyebrow">What it may indicate</dt><dd className="mt-1 text-sm">{s.may}</dd></div>
                  <div><dt className="eyebrow">Why it matters</dt><dd className="mt-1 text-sm">{s.why}</dd></div>
                  <div className="rounded-xl bg-coral-soft p-3"><dt className="eyebrow !text-coral-deep">What to do</dt><dd className="mt-1 text-sm font-semibold">{s.action}</dd></div>
                </dl>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-paper"><div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
        <div><h2 className="font-display text-3xl">After birth: seek care urgently if you notice</h2><ul className="mt-4 space-y-2">{POSTPARTUM_SIGNS.map((x) => <li key={x} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-coral-deep" />{x}</li>)}</ul></div>
        <div><h2 className="font-display text-3xl">Newborn danger signs</h2><ul className="mt-4 space-y-2">{NEWBORN_DANGER.map((x) => <li key={x} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-coral-deep" />{x}</li>)}</ul></div>
      </div></section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl">If you feel you cannot go on</h2>
        <p className="mt-3 text-ink-2">If you are thinking about harming yourself or your baby, you are not alone and help is available. Tell someone near you now or call:</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">{MENTAL_CONTACTS.map((c) => <li key={c.number}><a href={`tel:${c.number}`} className="flex items-center justify-between rounded-xl border-2 border-lavender-deep/30 p-4 hover:bg-lavender-soft"><span>{c.label}</span><b className="num text-xl">{c.number}</b></a></li>)}</ul>
        <p className="mt-6 text-sm text-slate"><Link href="/discover/find-care" className="font-semibold underline">Find the nearest facility</Link> · <Link href="/health/wellness/care" className="font-semibold underline">Emotional support and breathing exercises</Link></p>
      </section>
    </>
  );
}
