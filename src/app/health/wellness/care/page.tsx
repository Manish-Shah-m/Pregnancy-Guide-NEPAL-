import Link from "next/link";
import { Download, Phone } from "lucide-react";
import { Breathing } from "@/components/Breathing";
import { EDUCATION, RELAXATION } from "@/data/wellness";
import { MENTAL_CONTACTS, EMERGENCY_CONTACTS } from "@/lib/nepal";

export default function Page() {
  return (
    <div className="space-y-12">
      <section aria-labelledby="br"><h2 id="br" className="hand mb-4 text-4xl text-[#2a2150]">A few slow breaths</h2><Breathing /></section>

      <section aria-labelledby="ed" className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div><h2 id="ed" className="hand text-4xl text-[#2a2150]">Understanding what you feel</h2>
          <p className="mt-2 text-[#5f4488]">Short, gentle reading. None of this is a diagnosis.</p>
          <h3 className="hand mt-8 text-3xl">Small ways to ease</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5">{RELAXATION.map((r) => <li key={r}>{r}</li>)}</ul></div>
        <div className="space-y-3">{EDUCATION.map((e, i) => (
          <details key={e.id} open={i === 0} className="rounded-2xl bg-[#fbf6ec] p-5 open:shadow-md"><summary className="hand cursor-pointer text-2xl">{e.title}</summary><div className="mt-3 space-y-2 text-ink-2">{e.body.map((b) => <p key={b}>{b}</p>)}</div></details>))}</div>
      </section>

      <section aria-labelledby="help" className="rounded-[2rem] bg-[#2a2150] p-8 text-white sm:p-10">
        <h2 id="help" className="hand text-4xl text-butter">If it feels like too much</h2>
        <p className="mt-2 max-w-2xl text-white/80">If you are having thoughts of harming yourself or your baby, or you cannot keep yourself safe, please tell someone near you right now and call one of these numbers. You are not a burden and help is available.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">{[...MENTAL_CONTACTS, EMERGENCY_CONTACTS[0], EMERGENCY_CONTACTS[1]].map((c) => <li key={c.number}><a href={`tel:${c.number}`} className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 hover:bg-white/20"><span className="flex items-center gap-2"><Phone size={16} aria-hidden />{c.label}</span><b className="num text-xl text-butter">{c.number}</b></a></li>)}</ul>
        <p className="mt-5 text-sm text-white/65">You can also go to the nearest hospital, or visit <Link href="/discover/find-care" className="underline">the care finder</Link>. Talk to your antenatal or postnatal health worker about how you feel.</p>
      </section>

      <section aria-labelledby="data" className="rounded-2xl border border-[#5f4488]/25 p-6"><h2 id="data" className="hand text-3xl">Your data, your choice</h2>
        <p className="mt-2 text-ink-2">Diary pages and check-ins are encrypted and visible only to you. Administrators cannot read them. You can download a copy or delete everything from your account at any time.</p>
        <div className="mt-4 flex flex-wrap gap-3"><a href="/api/account/export" className="btn btn-ink"><Download size={18} aria-hidden />Download my data</a><Link href="/account" className="btn btn-line">Account &amp; deletion</Link></div></section>
    </div>
  );
}
