import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { connectDB, dbConfigured } from "@/lib/db";
import { CommunityPost } from "@/lib/models";
import { COMMUNITY_CATEGORIES } from "@/data/community";
import { NewPostForm } from "@/components/CommunityBits";
import { cn, fmtDate, ser } from "@/lib/utils";
import { getLang } from "@/lib/i18n-server";

export const metadata: Metadata = { title: "Mother-to-mother community", description: "A moderated space for expecting and new mothers to ask questions and share experiences. Not a substitute for medical advice." };

type Post = { _id: string; title: string; body: string; authorName: string; category: string; commentCount: number; createdAt: string };

export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const cat = COMMUNITY_CATEGORIES.find((c) => c.key === category)?.key;
  const [user, lang] = await Promise.all([getSessionUser(), getLang()]);
  let posts: Post[] = [];
  if (dbConfigured) { try { await connectDB(); posts = ser(await CommunityPost.find({ status: "visible", ...(cat && { category: cat }) }).sort({ createdAt: -1 }).limit(40).lean()) as Post[]; } catch { /* empty state */ } }
  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[280px_1fr]">
      <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
        <div><p className="eyebrow">Community</p><h1 className="mt-2 font-display text-4xl leading-tight">You are not doing this alone.</h1></div>
        <nav aria-label="Discussion categories"><ul className="space-y-1">
          <li><Link href="/discover/community" className={cn("block rounded-xl px-4 py-2.5 font-semibold", !cat ? "bg-ink text-bone" : "hover:bg-paper")}>All discussions</Link></li>
          {COMMUNITY_CATEGORIES.map((c) => <li key={c.key}><Link href={`/discover/community?category=${c.key}`} className={cn("block rounded-xl px-4 py-2.5", cat === c.key ? "bg-ink text-bone" : "hover:bg-paper")}><span className="font-semibold">{c.label}</span><span className={cn("block text-xs", cat === c.key ? "text-paper/70" : "text-slate")}>{c.blurb}</span></Link></li>)}</ul></nav>
        <div className="rounded-2xl bg-lavender-soft p-4 text-sm"><p className="flex items-center gap-2 font-bold"><ShieldCheck size={16} aria-hidden />Moderated &amp; peer-led</p><p className="mt-1">Posts are reviewed when reported. Community discussions do not replace professional medical advice. <Link href="/discover/community/guidelines" className="font-semibold underline">Guidelines</Link></p></div>
      </aside>
      <div>
        <div className="mb-8"><NewPostForm loggedIn={Boolean(user)} defaultCategory={cat} /></div>
        {!dbConfigured && <p className="rounded-xl bg-butter/50 p-4">The community needs the database to be configured.</p>}
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {posts.map((p) => (
            <li key={p._id}><Link href={`/discover/community/${p._id}`} className="group block py-5">
              <p className="eyebrow">{COMMUNITY_CATEGORIES.find((c) => c.key === p.category)?.label}</p>
              <h2 className="mt-1 font-display text-2xl leading-snug group-hover:underline">{p.title}</h2>
              <p className="mt-1 line-clamp-2 text-ink-2">{p.body}</p>
              <p className="mt-2 flex items-center gap-3 text-xs font-semibold text-slate">{p.authorName} · {fmtDate(p.createdAt, lang)} <span className="flex items-center gap-1"><MessageCircle size={12} aria-hidden /><span className="num">{p.commentCount}</span></span></p>
            </Link></li>))}
        </ul>
        {dbConfigured && posts.length === 0 && <p className="mt-6 rounded-2xl bg-paper p-8 text-center text-slate">No discussions here yet. Be the first to start one.</p>}
      </div>
    </div>
  );
}
