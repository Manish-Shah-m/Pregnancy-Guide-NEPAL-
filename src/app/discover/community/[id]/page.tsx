import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Types } from "mongoose";
import { getSessionUser } from "@/lib/auth";
import { connectDB, dbConfigured } from "@/lib/db";
import { CommunityComment, CommunityPost } from "@/lib/models";
import { COMMUNITY_CATEGORIES } from "@/data/community";
import { CommentForm, ReportButton } from "@/components/CommunityBits";
import { Disclaimer } from "@/components/ui";
import { fmtDate, ser } from "@/lib/utils";
import { getLang } from "@/lib/i18n-server";

export const metadata: Metadata = { title: "Community discussion", robots: { index: false } };
type Post = { _id: string; title: string; body: string; authorName: string; category: string; createdAt: string };
type Comment = { _id: string; body: string; authorName: string; createdAt: string };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!dbConfigured || !Types.ObjectId.isValid(id)) notFound();
  await connectDB();
  const post = (await CommunityPost.findOne({ _id: id, status: "visible" }).lean()) as unknown as Post | null;
  if (!post) notFound();
  const [comments, user, lang] = await Promise.all([CommunityComment.find({ postId: id, status: "visible" }).sort({ createdAt: 1 }).limit(200).lean(), getSessionUser(), getLang()]);
  const p = ser(post); const cs = ser(comments) as unknown as Comment[];
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <Link href="/discover/community" className="text-sm font-semibold underline">← All discussions</Link>
      <p className="eyebrow mt-6">{COMMUNITY_CATEGORIES.find((c) => c.key === p.category)?.label}</p>
      <h1 className="mt-2 font-display text-4xl leading-tight">{p.title}</h1>
      <p className="mt-2 text-sm text-slate">{p.authorName} · {fmtDate(p.createdAt, lang)}</p>
      <p className="prose-read mt-6 whitespace-pre-wrap">{p.body}</p>
      <div className="mt-3"><ReportButton type="post" id={p._id} loggedIn={Boolean(user)} /></div>
      <div className="mt-8"><Disclaimer>Posts are from other mothers, not health professionals. Please speak to a health worker about medical concerns. In an emergency call 102.</Disclaimer></div>
      <h2 className="mt-12 font-display text-2xl"><span className="num">{cs.length}</span> {cs.length === 1 ? "reply" : "replies"}</h2>
      <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">{cs.map((c) => <li key={c._id} className="py-4"><p className="text-sm font-semibold">{c.authorName} <span className="font-normal text-slate">· {fmtDate(c.createdAt, lang)}</span></p><p className="mt-1 whitespace-pre-wrap">{c.body}</p><div className="mt-1"><ReportButton type="comment" id={c._id} loggedIn={Boolean(user)} /></div></li>)}</ul>
      <div className="mt-8"><CommentForm postId={p._id} loggedIn={Boolean(user)} /></div>
    </div>
  );
}
