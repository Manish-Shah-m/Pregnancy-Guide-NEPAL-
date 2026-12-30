import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { listArticles, articleImage, trackEvent } from "@/lib/content";
import { CATEGORIES } from "@/data/articles";
import { RecentlyViewed } from "@/components/ArticleBits";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Maternal health article library", description: "Referenced guides on pregnancy, nutrition, maternal health, mental wellness, breastfeeding, newborn care, vaccination and postpartum recovery in Nepal.", alternates: { canonical: "/discover/articles" } };
const LIMIT = 9;

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; page?: string }> }) {
  const sp = await searchParams;
  const q = sp.q?.trim().slice(0, 80) || undefined;
  const category = (CATEGORIES as readonly string[]).includes(sp.category ?? "") ? sp.category : undefined;
  const page = Math.max(1, Number(sp.page) || 1);
  const { items, total } = await listArticles({ q, category, page, limit: LIMIT });
  if (q) void trackEvent("search", q.toLowerCase());
  const pages = Math.ceil(total / LIMIT);
  const href = (o: Record<string, string | undefined>) => { const p = new URLSearchParams(); Object.entries({ q, category, ...o }).forEach(([k, v]) => v && p.set(k, v)); const s = p.toString(); return `/discover/articles${s ? `?${s}` : ""}`; };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="eyebrow">Article library</p>
      <h1 className="mt-3 font-display text-5xl leading-tight sm:text-6xl">Guides you can trust.</h1>
      <form action="/discover/articles" className="mt-8 flex max-w-2xl gap-2" role="search">
        {category && <input type="hidden" name="category" value={category} />}
        <div className="relative flex-1"><Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate" aria-hidden /><label htmlFor="q" className="sr-only">Search articles</label><input id="q" name="q" defaultValue={q} placeholder="Search: iron, vaccines, breastfeeding…" className="field !pl-11" /></div>
        <button className="btn btn-ink">Search</button>
      </form>
      <nav aria-label="Categories" className="scrollx mt-6 flex gap-2 pb-1">
        <Link href={href({ category: undefined })} aria-current={!category} className={cn("shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold", !category ? "border-ink bg-ink text-bone" : "border-ink/20")}>All</Link>
        {CATEGORIES.map((c) => <Link key={c} href={href({ category: c, page: undefined })} aria-current={category === c} className={cn("shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold", category === c ? "border-ink bg-ink text-bone" : "border-ink/20 hover:bg-paper")}>{c}</Link>)}
      </nav>
      <p className="mt-6 text-sm text-slate" role="status"><span className="num">{total}</span> {total === 1 ? "article" : "articles"}{q ? ` for “${q}”` : ""}{category ? ` in ${category}` : ""}</p>
      <ul className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a, i) => { const im = articleImage(a.image); return (
          <li key={a.slug} className={i === 0 && page === 1 && !q ? "lg:col-span-2" : ""}>
            <Link href={`/discover/articles/${a.slug}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-sand"><Image src={im.src} alt="" fill sizes="(min-width:1024px) 33vw, 95vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
              <p className="eyebrow mt-4">{a.category} · <span className="num">{a.readMin}</span> min read</p>
              <h2 className="mt-1 font-display text-2xl leading-snug group-hover:underline">{a.title}</h2>
              <p className="mt-1 line-clamp-2 text-ink-2">{a.description}</p>
              <p className="mt-2 text-xs font-semibold text-slate">{a.reviewStatus === "reviewed" ? "Clinically reviewed" : "Editorial review"} · {a.reviewedAt ? new Date(a.reviewedAt).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) : "—"}</p>
            </Link>
          </li>); })}
      </ul>
      {items.length === 0 && <p className="mt-10 rounded-2xl bg-paper p-8 text-center text-slate">No articles match. Try a different word or <Link href="/discover/articles" className="font-semibold underline">clear filters</Link>.</p>}
      {pages > 1 && <nav aria-label="Pages" className="mt-12 flex justify-center gap-2">{Array.from({ length: pages }, (_, i) => i + 1).map((n) => <Link key={n} href={href({ page: String(n) })} aria-current={n === page ? "page" : undefined} className={cn("grid size-11 place-items-center rounded-full border font-semibold num", n === page ? "border-ink bg-ink text-bone" : "border-ink/20")}>{n}</Link>)}</nav>}
      <RecentlyViewed />
    </div>
  );
}
