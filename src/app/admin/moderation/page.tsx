import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { CommunityComment, CommunityPost, CommunityReport } from "@/lib/models";
import { ModerationButtons } from "@/components/AdminClient";
import { fmtDate, ser } from "@/lib/utils";
import { GUIDELINES } from "@/data/community";

export const metadata = { title: "Moderation" };
type R = { _id: string; targetType: "post" | "comment"; targetId: string; postId?: string; reason: string; createdAt: string };
type P = { _id: string; title: string; body: string; authorName: string; status: string; createdAt: string };

export default async function Page() {
  await requireRole(["admin", "editor"], "/admin/moderation");
  await connectDB();
  const reports = ser(await CommunityReport.find({ status: "open" }).sort({ createdAt: 1 }).limit(50).lean()) as R[];
  const items = await Promise.all(reports.map(async (r) => { const t = r.targetType === "post" ? await CommunityPost.findById(r.targetId).lean() : await CommunityComment.findById(r.targetId).lean(); return { r, text: t ? (t.body as string) : null, title: r.targetType === "post" && t ? (t.title as string) : null, author: t?.authorName as string | undefined, hidden: t?.status === "hidden" }; }));
  const recent = ser(await CommunityPost.find().sort({ createdAt: -1 }).limit(15).lean()) as P[];
  return (
    <div className="space-y-10">
      <div><h1 className="font-display text-4xl">Moderation</h1><p className="mt-1 text-sm text-slate">Reviewing reported content. Community guidelines are managed in <code>src/data/community.ts</code> and shown publicly <Link className="underline" href="/discover/community/guidelines">here</Link> ({GUIDELINES.length} rules).</p></div>
      <section><h2 className="font-display text-2xl">Open reports ({items.length})</h2>
        <ul className="mt-4 space-y-3">{items.map(({ r, text, title, author, hidden }) => (
          <li key={r._id} className="rounded-2xl bg-white p-5"><p className="text-xs font-bold uppercase tracking-wider text-slate">{r.targetType} · reported {fmtDate(r.createdAt)} · by a member</p>
            <p className="mt-1 rounded-lg bg-rose-soft px-3 py-2 text-sm"><b>Reason:</b> {r.reason}</p>
            {text ? <div className="mt-3">{title && <p className="font-semibold">{title}</p>}<p className="whitespace-pre-wrap text-sm text-ink-2">{text}</p><p className="mt-1 text-xs text-slate">By {author}</p></div> : <p className="mt-3 text-sm text-slate">Content no longer exists.</p>}
            <div className="mt-4">{text ? <ModerationButtons kind={r.targetType} id={r.targetId} hidden={hidden} reportId={r._id} /> : null}</div></li>))}
          {!items.length && <li className="rounded-2xl bg-white p-6 text-slate">No open reports. All clear.</li>}</ul></section>
      <section><h2 className="font-display text-2xl">Recent discussions</h2>
        <ul className="mt-4 divide-y divide-ink/10 rounded-2xl bg-white">{recent.map((p) => <li key={p._id} className="flex flex-wrap items-center justify-between gap-3 p-4"><div className="min-w-0"><p className="truncate font-semibold">{p.title} {p.status === "hidden" && <span className="ml-2 rounded-full bg-ink/10 px-2 py-0.5 text-xs">hidden</span>}</p><p className="truncate text-sm text-slate">{p.authorName} · {fmtDate(p.createdAt)}</p></div><ModerationButtons kind="post" id={p._id} hidden={p.status === "hidden"} /></li>)}
          {!recent.length && <li className="p-6 text-slate">No discussions yet.</li>}</ul></section>
    </div>
  );
}
