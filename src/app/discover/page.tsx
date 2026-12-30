import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, MapPin, MessagesSquare } from "lucide-react";
import { MapArt } from "@/components/visuals";
import { listArticles } from "@/lib/content";

export const metadata: Metadata = { title: "Discover — guides, healthcare finder & community", description: "Trusted maternal health articles, the Nepal healthcare facility finder and a moderated mother-to-mother community." };

export default async function Page() {
  const { items } = await listArticles({ limit: 5 });
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="eyebrow">Discover</p>
      <h1 className="mt-3 max-w-4xl font-display text-5xl leading-[1.05] sm:text-7xl">Find answers, find care, find each other.</h1>
      <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <section className="rounded-3xl bg-ink p-8 text-paper"><BookOpen className="text-lavender" aria-hidden /><h2 className="mt-4 font-display text-4xl">Article library</h2><p className="mt-2 max-w-md text-paper/70">Referenced guides across pregnancy, nutrition, baby care and mental wellness.</p>
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">{items.map((a) => <li key={a.slug}><Link href={`/discover/articles/${a.slug}`} className="flex items-center justify-between gap-3 py-3 hover:text-lavender"><span>{a.title}</span><ArrowUpRight size={16} aria-hidden /></Link></li>)}</ul>
          <Link href="/discover/articles" className="btn btn-primary mt-6">Browse all guides</Link></section>
        <div className="space-y-6">
          <Link href="/discover/find-care" className="group block rounded-3xl bg-lavender-soft p-6"><MapPin className="text-lavender-deep" aria-hidden /><h2 className="mt-3 font-display text-3xl">Find healthcare near me</h2><MapArt className="mt-4 rounded-2xl" /><p className="mt-3 flex items-center gap-1 font-semibold underline">Open the finder <ArrowUpRight size={16} aria-hidden /></p></Link>
          <Link href="/discover/community" className="group block rounded-3xl border-2 border-ink/15 p-6 hover:bg-paper"><MessagesSquare className="text-lavender-deep" aria-hidden /><h2 className="mt-3 font-display text-3xl">Community</h2><p className="mt-1 text-ink-2">Moderated, kind, mother-to-mother support. Not a substitute for medical advice.</p></Link>
        </div>
      </div>
    </div>
  );
}
