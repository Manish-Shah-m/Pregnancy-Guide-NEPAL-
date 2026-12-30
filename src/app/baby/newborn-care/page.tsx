import type { Metadata } from "next";
import { PageHero, GridGuide } from "@/components/Guides";
import { NEWBORN } from "@/data/baby";
import { NEWBORN_DANGER } from "@/data/safety";
import { IMG } from "@/lib/images";
import { Disclaimer } from "@/components/ui";
import { Siren } from "lucide-react";

export const metadata: Metadata = { title: "Newborn care Nepal — bathing, cord care, safe sleep & danger signs", description: "Newborn hygiene and care: bathing, umbilical cord care, nappy changing, skin and oral care, safe sleep, clothing, infection prevention and newborn danger signs.", alternates: { canonical: "/baby/newborn-care" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Newborn care" title="Clean, warm, close." lead="Newborns need very little: warmth, milk, cleanliness and your closeness. These are the basics, and the signs that mean it is time to see a health worker." img={IMG.newbornSleep} />
      <GridGuide blocks={NEWBORN} />
      <section className="bg-coral text-midnight"><div className="mx-auto max-w-7xl px-4 py-14 sm:px-6"><h2 className="flex items-center gap-3 font-display text-4xl"><Siren aria-hidden />Newborn danger signs: go to a health facility now</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-2 font-medium sm:grid-cols-2">{NEWBORN_DANGER.map((d) => <li key={d} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-midnight" />{d}</li>)}</ul></div></section>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6"><Disclaimer>Sources: WHO postnatal care recommendations (2022), UNICEF. Follow your health worker&apos;s advice for your baby.</Disclaimer></div>
    </>
  );
}
