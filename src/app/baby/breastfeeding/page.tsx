import type { Metadata } from "next";
import { PageHero, IndexedGuide, LatchDiagram } from "@/components/Guides";
import { BREASTFEEDING } from "@/data/baby";
import { IMG } from "@/lib/images";
import { Disclaimer } from "@/components/ui";

export const metadata: Metadata = { title: "Breastfeeding guide Nepal — colostrum, latch, positions & storage", description: "A practical breastfeeding guide: benefits, colostrum, latch, positions, feeding signs, common difficulties, expressing and storing milk, and when to seek help.", alternates: { canonical: "/baby/breastfeeding" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Breastfeeding" title="Your milk, your baby, your pace." lead="WHO recommends starting within the first hour, exclusive breastfeeding for six months and continuing with family foods up to two years or beyond. Here is how to make it work." img={IMG.feeding} />
      <IndexedGuide blocks={BREASTFEEDING} aside={<LatchDiagram />} />
      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6"><Disclaimer>Sources: WHO infant and young child feeding fact sheet; WHO postnatal care recommendations (2022); UNICEF Nepal. Always ask a health worker if you are worried about feeding.</Disclaimer></div>
    </>
  );
}
