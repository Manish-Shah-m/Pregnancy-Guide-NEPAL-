import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, TimelineGuide } from "@/components/Guides";
import { POSTPARTUM } from "@/data/baby";
import { POSTPARTUM_SIGNS } from "@/data/safety";
import { IMG } from "@/lib/images";
import { Disclaimer } from "@/components/ui";

export const metadata: Metadata = { title: "Postpartum recovery Nepal — healing, food, rest & check-ups", description: "Physical recovery, nutrition, sleep, emotional changes, postnatal check-ups and postpartum warning signs.", alternates: { canonical: "/baby/postpartum" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Postpartum recovery" title="You matter too." lead="The weeks after birth are a time of healing. Rest, eat well, accept help, and keep your check-ups." img={IMG.feeding2} />
      <TimelineGuide blocks={POSTPARTUM} />
      <section className="bg-coral-soft/60"><div className="mx-auto max-w-3xl px-4 py-12 sm:px-6"><h2 className="font-display text-3xl">Seek care urgently if you notice</h2><ul className="mt-4 space-y-2">{POSTPARTUM_SIGNS.map((s) => <li key={s} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-coral-deep" />{s}</li>)}</ul><p className="mt-5 text-sm">Feeling low or anxious? <Link className="font-semibold underline" href="/health/wellness/care">Emotional support and helplines</Link>. Ambulance: <b>102</b>.</p></div></section>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6"><Disclaimer>Source: WHO recommendations on maternal and newborn care for a positive postnatal experience (2022).</Disclaimer></div>
    </>
  );
}
