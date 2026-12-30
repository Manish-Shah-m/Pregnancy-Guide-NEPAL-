import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Clock, ExternalLink } from "lucide-react";
import { getArticle, relatedArticles, articleImage, trackEvent } from "@/lib/content";
import { getSessionUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Bookmark } from "@/lib/models";
import { ArticleBody } from "@/components/ArticleBody";
import { BookmarkButton, ShareButtons, TrackView } from "@/components/ArticleBits";
import { Disclaimer } from "@/components/ui";
import { APP_URL, fmtDate } from "@/lib/utils";
import { getLang } from "@/lib/i18n-server";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return {};
  const im = articleImage(a.image);
  return { title: a.title, description: a.description, alternates: { canonical: `/discover/articles/${a.slug}` }, openGraph: { type: "article", title: a.title, description: a.description, publishedTime: a.publishedAt, images: [im.src] } };
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) notFound();
  const [user, lang, related] = await Promise.all([getSessionUser(), getLang(), relatedArticles(a)]);
  void trackEvent("article_view", a.slug);
  let saved = false;
  if (user) { try { await connectDB(); saved = Boolean(await Bookmark.exists({ userId: user._id, slug })); } catch { /* ignore */ } }
  const im = articleImage(a.image);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "MedicalWebPage", headline: a.title, description: a.description, datePublished: a.publishedAt, dateModified: a.reviewedAt ?? a.publishedAt,
    author: { "@type": "Organization", name: a.author }, publisher: { "@type": "Organization", name: "Pregnancy Guide Nepal", url: APP_URL },
    image: im.src, url: `${APP_URL}/discover/articles/${a.slug}`, lastReviewed: a.reviewedAt, citation: a.references.map((r) => r.url), inLanguage: "en",
  };
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TrackView slug={a.slug} title={a.title} />
      <header className="mx-auto max-w-3xl px-4 pb-8 pt-14 sm:px-6">
        <Link href={`/discover/articles?category=${encodeURIComponent(a.category)}`} className="eyebrow hover:underline">{a.category}</Link>
        <h1 className="mt-3 font-display text-4xl leading-[1.08] sm:text-6xl">{a.title}</h1>
        <p className="mt-5 font-read text-xl text-ink-2">{a.description}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-ink/10 py-4 text-sm">
          <ul className="space-y-1 text-ink-2">
            <li>By {a.author}</li>
            <li className="flex items-center gap-1.5"><BadgeCheck size={16} className={a.reviewStatus === "reviewed" ? "text-lavender-deep" : "text-slate"} aria-hidden />{a.reviewStatus === "reviewed" ? `Medically reviewed${a.reviewer ? ` by ${a.reviewer}` : ""}` : "Editorial review completed; awaiting clinician sign-off"} · last reviewed <time dateTime={a.reviewedAt}>{a.reviewedAt ? fmtDate(a.reviewedAt, lang) : "—"}</time></li>
            <li className="flex items-center gap-1.5"><Clock size={16} aria-hidden />Published {fmtDate(a.publishedAt, lang)} · <span className="num">{a.readMin}</span> min read</li>
          </ul>
          <div className="no-print flex gap-2"><BookmarkButton slug={a.slug} saved={saved} loggedIn={Boolean(user)} /><ShareButtons title={a.title} /></div>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-4 sm:px-6"><div className="relative aspect-[21/9] overflow-hidden rounded-3xl bg-sand"><Image src={im.src} alt={im.alt} fill priority sizes="(min-width:1024px) 1000px, 95vw" className="object-cover" /></div></div>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <ArticleBody body={a.body} />
        <section aria-labelledby="refs" className="mt-14 rounded-2xl bg-paper p-6"><h2 id="refs" className="font-display text-2xl">References</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">{a.references.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline">{r.title}<ExternalLink size={12} className="ml-1 inline" aria-hidden /></a> <span className="text-slate">— {r.org}</span></li>)}</ol></section>
        <div className="mt-8"><Disclaimer /></div>
        <p className="mt-4 text-sm text-slate">If you think you or your baby need urgent care, call 102 or go to the nearest hospital. <Link href="/health/safety" className="font-semibold underline">Warning signs</Link></p>
      </div>
      {related.length > 0 && <section className="no-print border-t border-ink/10 bg-paper"><div className="mx-auto max-w-5xl px-4 py-14 sm:px-6"><h2 className="font-display text-3xl">Related reading</h2><ul className="mt-6 grid gap-6 sm:grid-cols-3">{related.map((r) => <li key={r.slug}><Link href={`/discover/articles/${r.slug}`} className="group block"><p className="eyebrow">{r.category}</p><h3 className="mt-1 font-display text-xl leading-snug group-hover:underline">{r.title}</h3></Link></li>)}</ul></div></section>}
    </article>
  );
}
