"use client";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { Bookmark, BookmarkCheck, Check, Printer, Share2 } from "lucide-react";
import { toggleBookmarkAction } from "@/actions/health";
import { cn } from "@/lib/utils";

export function BookmarkButton({ slug, saved, loggedIn }: { slug: string; saved: boolean; loggedIn: boolean }) {
  const [on, setOn] = useState(saved);
  const [pending, start] = useTransition();
  if (!loggedIn) return <Link href={`/login?next=/discover/articles/${slug}`} className="btn btn-line !min-h-10 text-sm"><Bookmark size={16} aria-hidden />Save</Link>;
  return (
    <button disabled={pending} aria-pressed={on} onClick={() => start(async () => { const r = await toggleBookmarkAction(slug); if (r.ok) setOn(Boolean(r.saved)); })} className={cn("btn !min-h-10 text-sm", on ? "btn-ink" : "btn-line")}>
      {on ? <BookmarkCheck size={16} aria-hidden /> : <Bookmark size={16} aria-hidden />}{on ? "Saved" : "Save"}
    </button>
  );
}

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = location.href;
    if (navigator.share) { try { await navigator.share({ title, url }); return; } catch { /* cancelled */ } }
    await navigator.clipboard?.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="no-print flex gap-2">
      <button onClick={share} className="btn btn-line !min-h-10 text-sm">{copied ? <Check size={16} aria-hidden /> : <Share2 size={16} aria-hidden />}{copied ? "Link copied" : "Share"}</button>
      <button onClick={() => window.print()} className="btn btn-line !min-h-10 text-sm"><Printer size={16} aria-hidden />Print</button>
    </div>
  );
}

const KEY = "pgn_recent_articles";
type Recent = { slug: string; title: string };

export function TrackView({ slug, title }: Recent) {
  useEffect(() => {
    try {
      const list: Recent[] = JSON.parse(localStorage.getItem(KEY) || "[]");
      localStorage.setItem(KEY, JSON.stringify([{ slug, title }, ...list.filter((x) => x.slug !== slug)].slice(0, 6)));
    } catch { /* storage unavailable */ }
  }, [slug, title]);
  return null;
}

// Only public article titles are kept on this device; no health data is stored in the browser.
export function RecentlyViewed() {
  const [items, setItems] = useState<Recent[]>([]);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { /* ignore */ } }, []);
  if (!items.length) return null;
  return (
    <section aria-labelledby="rv" className="mt-12"><h2 id="rv" className="eyebrow">Recently viewed on this device</h2>
      <ul className="mt-3 flex flex-wrap gap-2">{items.map((i) => <li key={i.slug}><Link href={`/discover/articles/${i.slug}`} className="block rounded-full border border-ink/15 px-4 py-1.5 text-sm font-semibold hover:bg-ink hover:text-bone">{i.title}</Link></li>)}</ul></section>
  );
}
