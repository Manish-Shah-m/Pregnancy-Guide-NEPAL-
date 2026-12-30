import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms & medical disclaimer" };

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="eyebrow">Terms</p><h1 className="mt-2 font-display text-5xl">Terms &amp; medical disclaimer</h1>
      <div className="prose-read mt-8">
        <h2>Educational information, not medical advice</h2>
        <p>Pregnancy Guide Nepal provides general educational information. It does not diagnose, treat or prescribe, and it is not a substitute for care from a doctor, nurse or midwife. Calculated dates and milestones are estimates. Always confirm them with a qualified health professional.</p>
        <h2>Emergencies</h2>
        <p>If you think you or your baby may be in danger, call 102 or go to the nearest hospital immediately. Do not use this website to decide whether to seek emergency care.</p>
        <h2>Content and sources</h2>
        <p>We base content on WHO, UNICEF and Nepal Government sources, and display review dates. Medical guidance and national programmes change; where our content differs from your health worker&apos;s advice, follow your health worker.</p>
        <h2>Healthcare finder</h2>
        <p>Facility information may be incomplete or outdated. Listings marked &ldquo;Verified&rdquo; were checked by our team on the date shown; other listings come from community-maintained OpenStreetMap data. Call ahead where you can.</p>
        <h2>Community</h2>
        <p>Community posts are opinions of individual users. Follow the <a href="/discover/community/guidelines">guidelines</a>. We may remove content and suspend accounts that break them.</p>
        <h2>Your account</h2><p>Keep your password private. You can delete your account at any time.</p>
      </div>
    </div>
  );
}
