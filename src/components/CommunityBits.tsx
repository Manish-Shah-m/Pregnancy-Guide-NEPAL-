"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Flag, Send } from "lucide-react";
import { COMMUNITY_CATEGORIES } from "@/data/community";
import { createCommentAction, createPostAction, reportAction } from "@/actions/community";
import { Field } from "./ui";

export function NewPostForm({ loggedIn, defaultCategory }: { loggedIn: boolean; defaultCategory?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ category: defaultCategory ?? "pregnancy", title: "", body: "" });
  const [err, setErr] = useState("");
  const [pending, start] = useTransition();
  if (!loggedIn) return <Link href="/login?next=/discover/community" className="btn btn-ink">Sign in to join the conversation</Link>;
  if (!open) return <button onClick={() => setOpen(true)} className="btn btn-primary">Start a discussion</button>;
  return (
    <form className="space-y-4 rounded-3xl border-2 border-lavender-deep/30 bg-white p-6" onSubmit={(e) => { e.preventDefault(); start(async () => { const r = await createPostAction(f); if (r.ok) router.push(`/discover/community/${r.id}`); else setErr(r.error ?? ""); }); }}>
      <p className="rounded-lg bg-butter/50 px-3 py-2 text-sm">Please do not share phone numbers, addresses or photos of your children. For urgent symptoms, go to a hospital or call 102 instead of posting.</p>
      <Field label="Category" id="c-cat"><select id="c-cat" className="field" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>{COMMUNITY_CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}</select></Field>
      <Field label="Title" id="c-title"><input id="c-title" className="field" maxLength={160} required value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></Field>
      <Field label="Your message" id="c-body" hint="You will appear to others by your first name only."><textarea id="c-body" className="field" rows={5} maxLength={4000} required value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} /></Field>
      {err && <p role="alert" className="err">{err}</p>}
      <div className="flex gap-3"><button disabled={pending} className="btn btn-ink"><Send size={16} aria-hidden />Post</button><button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button></div>
    </form>
  );
}

export function CommentForm({ postId, loggedIn }: { postId: string; loggedIn: boolean }) {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [err, setErr] = useState("");
  const [pending, start] = useTransition();
  if (!loggedIn) return <p className="rounded-xl bg-paper p-4"><Link className="font-semibold underline" href={`/login?next=/discover/community/${postId}`}>Sign in</Link> to reply.</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); start(async () => { const r = await createCommentAction(postId, body); if (r.ok) { setBody(""); setErr(""); router.refresh(); } else setErr(r.error ?? ""); }); }} className="space-y-3">
      <label htmlFor="reply" className="lbl">Reply kindly</label>
      <textarea id="reply" rows={3} maxLength={2000} required value={body} onChange={(e) => setBody(e.target.value)} className="field" />
      {err && <p role="alert" className="err">{err}</p>}
      <button disabled={pending} className="btn btn-ink">Reply</button>
    </form>
  );
}

export function ReportButton({ type, id, loggedIn }: { type: "post" | "comment"; id: string; loggedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();
  if (!loggedIn) return null;
  if (msg) return <span role="status" className="text-xs font-semibold text-slate">{msg}</span>;
  if (!open) return <button onClick={() => setOpen(true)} className="inline-flex items-center gap-1 text-xs font-semibold text-slate hover:text-alert"><Flag size={12} aria-hidden />Report</button>;
  return (
    <form className="mt-2 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); start(async () => { const r = await reportAction(type, id, reason); setMsg(r.ok ? r.message ?? "Reported." : r.error ?? "Could not report."); }); }}>
      <label className="sr-only" htmlFor={`r-${id}`}>Why are you reporting this?</label>
      <input id={`r-${id}`} value={reason} onChange={(e) => setReason(e.target.value)} maxLength={400} required placeholder="What is wrong with this?" className="field !min-h-10 flex-1 text-sm" />
      <button disabled={pending} className="btn btn-ink !min-h-10 text-sm">Send report</button><button type="button" onClick={() => setOpen(false)} className="btn btn-ghost !min-h-10 text-sm">Cancel</button>
    </form>
  );
}
