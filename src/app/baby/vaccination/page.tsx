import type { Metadata } from "next";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { getProfile, getVaccinationRecords } from "@/lib/queries";
import { VACCINE_SOURCES, VACCINE_VERIFIED_ON, MISSED_GUIDANCE, MOTHER_VACCINES } from "@/data/baby";
import { PageHero } from "@/components/Guides";
import { VaccinationTracker } from "@/components/VaccinationTracker";
import { IMG } from "@/lib/images";
import { getLang } from "@/lib/i18n-server";
import { fmtDate } from "@/lib/utils";
import { Disclaimer } from "@/components/ui";

export const metadata: Metadata = { title: "Vaccination schedule Nepal — National Immunization Programme", description: "Nepal's routine childhood immunisation schedule by age, what each vaccine protects against, what to do about missed doses, and a personal vaccination tracker.", alternates: { canonical: "/baby/vaccination" } };

export default async function Page() {
  const [user, lang] = await Promise.all([getSessionUser(), getLang()]);
  let birthDate: string | undefined; let records: { key: string; givenOn: string }[] = [];
  if (user) { try { const p = await getProfile(user._id); if (p?.status === "delivered") birthDate = p.birthDate; records = await getVaccinationRecords(user._id); } catch { /* browse-only */ } }
  return (
    <>
      <PageHero eyebrow="Vaccination & immunisation" title="Protection that starts on day one." lead="Vaccines in Nepal's National Immunization Programme are free at government health facilities. Here is the routine schedule, and a tracker you can use for your baby." img={IMG.vaccine} />
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="mb-10 flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--accent)]/40 bg-[var(--soft)] p-4 text-sm"><ShieldCheck className="text-[var(--accent-deep)]" aria-hidden /><p><b>Content verified {fmtDate(VACCINE_VERIFIED_ON, lang, { day: "numeric", month: "long", year: "numeric" })}</b> against the Ministry of Health and Population national schedule. The programme can change its schedule, so always confirm at your health post.</p></div>
        <VaccinationTracker birthDate={birthDate} records={records} loggedIn={Boolean(user)} />

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <section><h2 className="font-display text-3xl">For mothers</h2><ul className="mt-4 space-y-4">{MOTHER_VACCINES.map((m) => <li key={m.name} className="border-t border-ink/10 pt-3"><p className="font-semibold">{m.name}</p><p className="text-ink-2">{m.when}</p><p className="text-sm text-slate">{m.protects}</p></li>)}</ul></section>
          <section><h2 className="font-display text-3xl">If a dose was missed</h2><ul className="mt-4 list-disc space-y-2 pl-5 text-ink-2">{MISSED_GUIDANCE.map((m) => <li key={m}>{m}</li>)}</ul></section>
        </div>
        <section className="mt-16"><h2 className="font-display text-2xl">Official information sources</h2>
          <ul className="mt-3 space-y-2">{VACCINE_SOURCES.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold underline">{s.label}<ExternalLink size={14} aria-hidden /></a></li>)}</ul></section>
        <div className="mt-10"><Disclaimer>Dose numbers and ages shown here summarise the routine national schedule and are for general information. Your health worker will advise what is right for your child.</Disclaimer></div>
      </div>
    </>
  );
}
