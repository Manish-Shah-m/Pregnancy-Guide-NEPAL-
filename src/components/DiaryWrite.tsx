"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Lock, PenLine } from "lucide-react";
import { MOODS, FACTORS, PROMPTS, moodMeta } from "@/data/wellness";
import { saveJournalAction, saveMoodAction, deleteJournalAction } from "@/actions/wellness";
import { cn, fmtDate } from "@/lib/utils";
import { useI18n } from "./I18nProvider";

const SHAPES = ["rounded-[60%_40%_55%_45%/50%_55%_45%_50%]", "rounded-[45%_55%_40%_60%/55%_45%_55%_45%]", "rounded-[55%_45%_60%_40%/45%_60%_40%_55%]", "rounded-[40%_60%_45%_55%/60%_40%_60%_40%]"];

export function MoodPicker({ value, onChange, compact }: { value: string; onChange: (m: string) => void; compact?: boolean }) {
  const { t } = useI18n();
  return (
    <div role="radiogroup" aria-label="How do you feel?" className={cn("grid gap-2.5", compact ? "grid-cols-5" : "grid-cols-2 sm:grid-cols-5")}>
      {MOODS.map((m, i) => {
        const on = value === m.key;
        return (
          <button key={m.key} type="button" role="radio" aria-checked={on} onClick={() => onChange(on ? "" : m.key)}
            className={cn("relative flex min-h-[3.4rem] items-center justify-center px-2 py-2 text-sm font-bold transition-transform hover:-translate-y-0.5", SHAPES[i % 4], on ? "scale-105 shadow-lg ring-[3px] ring-[#2a2150]/70" : "opacity-85 hover:opacity-100")}
            style={{ background: m.color, color: m.ink }}>
            {on && <Check size={14} className="mr-1" aria-hidden />}{t(`mood.${m.key}`)}
          </button>
        );
      })}
    </div>
  );
}

export function Intensity({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div role="radiogroup" aria-label="How strongly?" className="flex items-center gap-3">
      <span className="text-xs font-semibold text-[#5f4488]">a little</span>
      <div className="flex gap-2">{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n} of 5`} onClick={() => onChange(n)} className={cn("grid size-9 place-items-center rounded-full border-2 text-xs font-bold num", value >= n ? "border-[#5f4488] bg-[#5f4488] text-white" : "border-[#5f4488]/40")}>{n}</button>)}</div>
      <span className="text-xs font-semibold text-[#5f4488]">very much</span>
    </div>
  );
}

export function MoodCheckIn() {
  const router = useRouter();
  const [mood, setMood] = useState("");
  const [intensity, setIntensity] = useState(3);
  const [factors, setFactors] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();
  const save = () => start(async () => {
    const r = await saveMoodAction({ mood, intensity, factors, note: note || undefined });
    if (r.ok) { setMsg("Noted. Thank you for checking in with yourself."); setMood(""); setFactors([]); setNote(""); router.refresh(); } else setMsg(r.error ?? "");
  });
  return (
    <section aria-labelledby="ci" className="rounded-[2rem] bg-white/70 p-6 sm:p-8">
      <h2 id="ci" className="hand text-4xl text-[#2a2150]">How are you, right now?</h2>
      <div className="mt-5"><MoodPicker value={mood} onChange={setMood} /></div>
      {mood && (
        <div className="mt-6 space-y-5">
          <Intensity value={intensity} onChange={setIntensity} />
          <fieldset><legend className="text-sm font-semibold text-[#5f4488]">Anything behind it? (optional)</legend>
            <div className="mt-2 flex flex-wrap gap-2">{FACTORS.map((f) => { const on = factors.includes(f); return <button key={f} type="button" aria-pressed={on} onClick={() => setFactors(on ? factors.filter((x) => x !== f) : [...factors, f])} className={cn("rounded-full border px-3 py-1.5 text-sm font-semibold", on ? "border-[#5f4488] bg-[#5f4488] text-white" : "border-[#5f4488]/30 bg-white")}>{f}</button>; })}</div></fieldset>
          <div><label htmlFor="ci-note" className="sr-only">A short note</label><input id="ci-note" maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} placeholder="A short note, if you like" className="field hand !text-xl" /></div>
          <button onClick={save} disabled={pending} className="btn btn-ink">Keep this feeling</button>
        </div>
      )}
      {msg && <p role="status" className="mt-4 text-sm font-semibold text-[#5f4488]">{msg}</p>}
    </section>
  );
}

export type EntryLite = { _id?: string; title?: string; body?: string; mood?: string; at?: string };

export function JournalComposer({ entry, onDone, autoFocus }: { entry?: EntryLite; onDone?: () => void; autoFocus?: boolean }) {
  const { lang } = useI18n();
  const router = useRouter();
  const [title, setTitle] = useState(entry?.title ?? "");
  const [body, setBody] = useState(entry?.body ?? "");
  const [mood, setMood] = useState(entry?.mood ?? "");
  const [prompt, setPrompt] = useState("");
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();
  const save = () => start(async () => {
    const r = await saveJournalAction({ id: entry?._id, title: title || undefined, body, mood: mood || undefined, prompt: prompt || undefined });
    if (r.ok) { setMsg(r.message ?? "Saved."); if (!entry?._id) { setTitle(""); setBody(""); setMood(""); setPrompt(""); } onDone?.(); router.refresh(); } else setMsg(r.error ?? "");
  });
  const date = entry?.at ? new Date(entry.at) : new Date();
  return (
    <section aria-labelledby="jt" className="paper paper-margin relative rounded-sm p-5 pl-10 shadow-[0_30px_60px_-30px_rgba(42,33,80,.55)] sm:p-8 sm:pl-14">
      <div className="flex items-center justify-between gap-3">
        <h2 id="jt" className="hand text-3xl text-rose-deep">{fmtDate(date, lang, { weekday: "long", day: "numeric", month: "long" })}</h2>
        <span className="flex items-center gap-1 text-xs font-semibold text-[#5f4488]"><Lock size={12} aria-hidden />Only you can read this</span>
      </div>
      <label htmlFor="j-title" className="sr-only">Title (optional)</label>
      <input id="j-title" maxLength={140} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="A title, if you want one" className="hand mt-2 w-full bg-transparent text-3xl font-bold leading-[36px] text-[#2a2150] placeholder:text-[#2a2150]/35 focus:outline-none" />
      <label htmlFor="j-body" className="sr-only">Your diary entry</label>
      <textarea id="j-body" autoFocus={autoFocus} rows={9} maxLength={20000} value={body} onChange={(e) => setBody(e.target.value)} placeholder={prompt || "Write whatever is on your mind…"} className="diary-text min-h-[324px] w-full resize-y bg-transparent placeholder:text-[#2a2150]/35 focus:outline-none" />
      <div className="mt-3 border-t border-dashed border-[#5f4488]/30 pt-4">
        <p className="text-sm font-semibold text-[#5f4488]">Need a little nudge? <span className="font-normal">(optional)</span></p>
        <div className="mt-2 flex flex-wrap gap-2">{PROMPTS.map((p) => <button key={p} type="button" onClick={() => { setPrompt(p); if (!body) setBody(""); }} className={cn("hand rounded-full border px-3 py-1 text-lg leading-tight", prompt === p ? "border-rose-deep bg-rose-soft" : "border-[#5f4488]/30 bg-white/60 hover:bg-white")}>{p}</button>)}</div>
        {prompt && <button type="button" className="mt-2 text-xs font-semibold underline" onClick={() => setBody((b) => (b ? b : "") + (b ? "\n\n" : "") + prompt + "\n")}>Add this question to my page</button>}
      </div>
      <div className="mt-5"><p className="mb-2 text-sm font-semibold text-[#5f4488]">Today I feel… <span className="font-normal">(optional)</span></p><MoodPicker compact value={mood} onChange={setMood} /></div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button onClick={save} disabled={pending || !body.trim()} className="btn btn-ink"><PenLine size={18} aria-hidden />{entry?._id ? "Save changes" : "Keep this page"}</button>
        {entry?._id && <button type="button" className="btn btn-ghost text-alert" onClick={() => confirm("Delete this diary page permanently?") && start(async () => { await deleteJournalAction(entry._id!); onDone?.(); router.refresh(); })}>Delete</button>}
        {onDone && <button type="button" className="btn btn-ghost" onClick={onDone}>Cancel</button>}
        {msg && <p role="status" className="text-sm font-semibold text-[#5f4488]">{msg}</p>}
      </div>
    </section>
  );
}

export function MoodDot({ mood, size = 12 }: { mood?: string; size?: number }) {
  const m = moodMeta(mood);
  return <span className="inline-block rounded-full" style={{ width: size, height: size, background: m?.color ?? "#d9d2c5" }} aria-hidden />;
}
