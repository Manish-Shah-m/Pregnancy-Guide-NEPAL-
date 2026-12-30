import type { Metadata } from "next";
import { DEVELOPMENT } from "@/data/baby";
import { PageHero } from "@/components/Guides";
import { StageTabs } from "@/components/StageTabs";
import { IMG } from "@/lib/images";

export const metadata: Metadata = { title: "Baby development month by month — newborn to 12 months", description: "Physical, cognitive, communication and social milestones, play ideas and warning signs for each stage of the first year.", alternates: { canonical: "/baby/development" } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Infant development" title="Every baby grows at their own rhythm." lead="Milestones are a typical range, not a deadline. Use them to enjoy your baby and to know when to ask for help." img={IMG.motherDoor} />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6"><StageTabs stages={DEVELOPMENT} /></div>
    </>
  );
}
