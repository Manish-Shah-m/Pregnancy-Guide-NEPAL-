import type { Metadata } from "next";
import Link from "next/link";
import { IMG } from "@/lib/images";

export const metadata: Metadata = { title: "About & medical review", description: "How Pregnancy Guide Nepal writes, references and reviews its maternal health content." };
const SOURCES = [["World Health Organization", "https://www.who.int/health-topics/maternal-health"], ["UNICEF Nepal", "https://www.unicef.org/nepal"], ["Ministry of Health and Population, Nepal", "https://mohp.gov.np"], ["Department of Health Services, Nepal", "https://dohs.gov.np"]];

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="eyebrow">About</p><h1 className="mt-2 font-display text-5xl leading-tight">Every mother deserves the right guidance, care and support.</h1>
      <div className="prose-read mt-8">
        <p>Pregnancy Guide Nepal is a maternal health companion designed for mothers and families in Nepal: week-by-week guidance, Nepali food, warning signs, appointment tools, a private diary, baby care and a map of care near you.</p>
        <h2>How content is made and reviewed</h2>
        <ul><li>Every article lists its references, preferring WHO, UNICEF, Nepal&apos;s Ministry of Health and Population and the Department of Health Services.</li>
          <li>Each article shows the date of its last review and whether a clinician has signed it off. Articles that have had editorial review but are awaiting clinician sign-off say so.</li>
          <li>We do not invent sources, give doses, prescribe supplements or diagnose.</li>
          <li>Vaccination and emergency contact information shows the date it was last checked.</li></ul>
        <h2>Reference organisations</h2>
        <ul>{SOURCES.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>
        <h2>Photography credits</h2>
        <p className="text-base">Photographs are from Pexels contributors under the Pexels licence: {Array.from(new Set(Object.values(IMG).map((i) => i.credit))).join(", ")}. Images illustrate themes and do not depict our users.</p>
        <h2>Spot a mistake?</h2><p>Please tell us through the <Link href="/contact">contact page</Link>. Corrections to medical content are prioritised.</p>
      </div>
    </div>
  );
}
