"use client";
import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Bell, Check, ChevronLeft, ChevronRight, Pencil, Pill, Plus, RotateCcw, Trash2, X } from "lucide-react";
import { appointmentStatusAction, deleteAppointmentAction, deleteReminderAction, saveAppointmentAction, saveReminderAction, toggleReminderAction } from "@/actions/health";
import type { Appt, Rem } from "@/lib/queries";
import { cn, fmtDate } from "@/lib/utils";
import { addDays, todayKey } from "@/lib/pregnancy";
import { Field } from "./ui";
import { useI18n } from "./I18nProvider";

const TYPES = [["antenatal", "Antenatal checkup"], ["ultrasound", "Ultrasound"], ["lab", "Laboratory test"], ["vaccination", "Vaccination"], ["consultation", "Doctor consultation"], ["postnatal", "Postnatal checkup"], ["other", "Other"]] as const;
const REMIND = [[0, "No reminder"], [60, "1 hour before"], [180, "3 hours before"], [1440, "1 day before"], [2880, "2 days before"]] as const;
const dayKey = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date(iso));
const toLocalInput = (iso: string) => { const d = new Date(iso); const p = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kathmandu", dateStyle: "short", timeStyle: "short" }).format(d); return p.replace(" ", "T"); };

type Draft = { id?: string; type: string; title: string; when: string; facility: string; notes: string; remindMinutes: number; emailReminder: boolean };
const blank = (day?: string): Draft => ({ type: "antenatal", title: "", when: `${day ?? addDays(todayKey(), 7)}T10:00`, facility: "", notes: "", remindMinutes: 1440, emailReminder: false });

export function AppointmentManager({ appts, reminders, emailVerified }: { appts: Appt[]; reminders: Rem[]; emailVerified: boolean }) {
  const { lang } = useI18n();
  const router = useRouter();
  const [pending, start] = useTransition();
  const [tab, setTab] = useState<"calendar" | "upcoming" | "history" | "reminders">("calendar");
  const [month, setMonth] = useState(todayKey().slice(0, 7));
  const [sel, setSel] = useState(todayKey());
  const [draft, setDraft] = useState<Draft | null>(null);
  const [err, setErr] = useState("");
  const [rem, setRem] = useState({ title: "", time: "08:00", kind: "medication" });
  const today = todayKey();

  const byDay = useMemo(() => { const m = new Map<string, Appt[]>(); appts.forEach((a) => { const k = dayKey(a.date); m.set(k, [...(m.get(k) ?? []), a]); }); return m; }, [appts]);
  const upcoming = appts.filter((a) => a.status === "scheduled" && dayKey(a.date) >= today);
  const history = [...appts].filter((a) => a.status === "completed" || dayKey(a.date) < today).reverse();

  const [y, mo] = month.split("-").map(Number);
  const first = new Date(Date.UTC(y, mo - 1, 1));
  const lead = first.getUTCDay();
  const dim = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: dim }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`)];
  const shift = (n: number) => { const d = new Date(Date.UTC(y, mo - 1 + n, 1)); setMonth(d.toISOString().slice(0, 7)); };

  const run = (fn: () => Promise<{ ok?: boolean; error?: string }>, after?: () => void) => start(async () => { setErr(""); const r = await fn(); if (r.ok === false) setErr(r.error ?? "Could not save."); else { after?.(); router.refresh(); } });
  const save = () => draft && run(() => saveAppointmentAction({ ...draft, type: draft.type as "other", facility: draft.facility || undefined, notes: draft.notes || undefined }), () => setDraft(null));

  const Row = ({ a }: { a: Appt }) => (
    <li className="flex flex-wrap items-center gap-3 py-4">
      <div className="min-w-0 flex-1"><p className={cn("font-semibold", a.status === "completed" && "line-through opacity-60")}>{a.title}</p>
        <p className="text-sm text-slate">{fmtDate(a.date, lang, { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })} · {TYPES.find((t) => t[0] === a.type)?.[1]}{a.facility ? ` · ${a.facility}` : ""}</p>{a.notes && <p className="mt-1 text-sm text-ink-2">{a.notes}</p>}</div>
      <div className="flex gap-1">
        <button className="grid size-10 place-items-center rounded-full hover:bg-black/5" aria-label={a.status === "completed" ? "Mark as scheduled" : "Mark as completed"} onClick={() => run(() => appointmentStatusAction(a._id, a.status !== "completed"))}>{a.status === "completed" ? <RotateCcw size={18} /> : <Check size={18} />}</button>
        <button className="grid size-10 place-items-center rounded-full hover:bg-black/5" aria-label={`Edit ${a.title}`} onClick={() => setDraft({ id: a._id, type: a.type, title: a.title, when: toLocalInput(a.date), facility: a.facility ?? "", notes: a.notes ?? "", remindMinutes: a.remindMinutes, emailReminder: a.emailReminder })}><Pencil size={18} /></button>
        <button className="grid size-10 place-items-center rounded-full text-alert hover:bg-black/5" aria-label={`Delete ${a.title}`} onClick={() => confirm("Delete this appointment?") && run(() => deleteAppointmentAction(a._id))}><Trash2 size={18} /></button>
      </div>
    </li>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Views" className="scrollx inline-flex max-w-full rounded-full bg-ink/5 p-1">
          {([["calendar", "Calendar"], ["upcoming", `Upcoming (${upcoming.length})`], ["history", "History"], ["reminders", "Reminders"]] as const).map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold", tab === k ? "bg-ink text-bone" : "text-ink-2")}>{l}</button>)}
        </div>
        <button className="btn btn-primary !min-h-11" onClick={() => setDraft(blank(tab === "calendar" ? sel : undefined))}><Plus size={18} aria-hidden />New appointment</button>
      </div>
      {err && <p role="alert" className="err mt-3">{err}</p>}

      {draft && (
        <form className="mt-6 grid gap-4 rounded-3xl border-2 border-[#4c6fb0]/40 bg-white p-6 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); save(); }}>
          <h2 className="font-display text-2xl sm:col-span-2">{draft.id ? "Edit appointment" : "New appointment"}</h2>
          <Field label="Type" id="a-type"><select id="a-type" className="field" value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value })}>{TYPES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field>
          <Field label="Title" id="a-title"><input id="a-title" required maxLength={120} className="field" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="e.g. 4th month check-up" /></Field>
          <Field label="Date and time (Nepal time)" id="a-when"><input id="a-when" type="datetime-local" required className="field" value={draft.when} onChange={(e) => setDraft({ ...draft, when: e.target.value })} /></Field>
          <Field label="Facility or doctor (optional)" id="a-fac"><input id="a-fac" maxLength={160} className="field" value={draft.facility} onChange={(e) => setDraft({ ...draft, facility: e.target.value })} /></Field>
          <Field label="Reminder" id="a-rem"><select id="a-rem" className="field" value={draft.remindMinutes} onChange={(e) => setDraft({ ...draft, remindMinutes: Number(e.target.value) })}>{REMIND.map(([m, l]) => <option key={m} value={m}>{l}</option>)}</select></Field>
          <label className="flex items-center gap-3 self-end pb-3 text-sm font-semibold"><input type="checkbox" className="size-5 accent-[#2f4d8a]" checked={draft.emailReminder} disabled={!emailVerified || draft.remindMinutes === 0} onChange={(e) => setDraft({ ...draft, emailReminder: e.target.checked })} />Also email me{!emailVerified && <span className="font-normal text-slate"> (verify your email first)</span>}</label>
          <div className="sm:col-span-2"><Field label="Notes (optional)" id="a-notes"><textarea id="a-notes" maxLength={600} rows={2} className="field" value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} placeholder="Questions to ask, things to bring…" /></Field></div>
          <div className="flex gap-3 sm:col-span-2"><button disabled={pending} className="btn btn-primary">Save appointment</button><button type="button" className="btn btn-ghost" onClick={() => setDraft(null)}>Cancel</button></div>
        </form>
      )}

      {tab === "calendar" && (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-2xl">{fmtDate(`${month}-01`, lang, { month: "long", year: "numeric" })}</h2>
              <div className="flex gap-1"><button className="grid size-10 place-items-center rounded-full border border-ink/15" aria-label="Previous month" onClick={() => shift(-1)}><ChevronLeft size={18} /></button><button className="grid size-10 place-items-center rounded-full border border-ink/15" aria-label="Next month" onClick={() => shift(1)}><ChevronRight size={18} /></button></div></div>
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold uppercase text-slate" aria-hidden>{["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i}>{d}</div>)}</div>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {cells.map((c, i) => c ? (() => { const n = byDay.get(c)?.length ?? 0; return (
                <button key={c} onClick={() => setSel(c)} aria-label={`${fmtDate(c, lang, { day: "numeric", month: "long" })}${n ? `, ${n} appointment${n > 1 ? "s" : ""}` : ""}`} aria-pressed={sel === c}
                  className={cn("relative aspect-square rounded-xl border text-sm font-semibold num", sel === c ? "border-[#2f4d8a] bg-[#2f4d8a] text-white" : c === today ? "border-[#4c6fb0] bg-[#e8eef9]" : "border-ink/10 bg-white hover:bg-[#f4f6fb]")}>
                  {Number(c.slice(8))}{n > 0 && <span className={cn("absolute bottom-1.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full", sel === c ? "bg-coral" : "bg-coral-deep")} />}
                </button>); })() : <div key={`e${i}`} />)}
            </div>
          </div>
          <div><h3 className="font-display text-xl">{fmtDate(sel, lang, { weekday: "long", day: "numeric", month: "long" })}</h3>
            <ul className="mt-2 divide-y divide-ink/10">{(byDay.get(sel) ?? []).map((a) => <Row key={a._id} a={a} />)}</ul>
            {!(byDay.get(sel)?.length) && <p className="mt-3 text-slate">Nothing planned. <button className="font-semibold underline" onClick={() => setDraft(blank(sel))}>Add an appointment</button></p>}</div>
        </div>
      )}
      {tab === "upcoming" && <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">{upcoming.map((a) => <Row key={a._id} a={a} />)}{!upcoming.length && <li className="py-6 text-slate">No upcoming appointments.</li>}</ul>}
      {tab === "history" && <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">{history.map((a) => <Row key={a._id} a={a} />)}{!history.length && <li className="py-6 text-slate">Past and completed appointments appear here.</li>}</ul>}
      {tab === "reminders" && (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div><h2 className="font-display text-2xl">Daily reminders</h2>
            <p className="mt-2 rounded-xl bg-butter/50 px-4 py-3 text-sm"><Pill size={16} className="mr-1 inline" aria-hidden />Use this to remember tablets or tasks your health worker has already advised. We never suggest medicines or doses; always follow the instructions you were given.</p>
            <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">{reminders.map((r) => (
              <li key={r._id} className="flex items-center gap-3 py-3"><Bell size={18} className={r.active ? "text-[#2f4d8a]" : "text-slate"} aria-hidden /><div className={cn("flex-1", !r.active && "opacity-50")}><p className="font-semibold">{r.title}</p><p className="num text-sm text-slate">{r.time} every day</p></div>
                <button className="rounded-full border border-ink/15 px-3 py-1 text-xs font-bold" onClick={() => run(() => toggleReminderAction(r._id, !r.active))}>{r.active ? "Pause" : "Resume"}</button>
                <button aria-label={`Delete ${r.title}`} className="grid size-10 place-items-center rounded-full text-alert hover:bg-black/5" onClick={() => run(() => deleteReminderAction(r._id))}><X size={18} /></button></li>))}
              {!reminders.length && <li className="py-6 text-slate">No reminders yet.</li>}</ul>
            <p className="mt-3 text-xs text-slate">Daily reminders show on your dashboard. Email reminders are sent for appointments.</p></div>
          <form className="space-y-4 self-start rounded-3xl border border-ink/10 bg-white p-6" onSubmit={(e) => { e.preventDefault(); run(() => saveReminderAction({ ...rem, kind: rem.kind as "other" }), () => setRem({ ...rem, title: "" })); }}>
            <h3 className="font-display text-xl">Add a reminder</h3>
            <Field label="What should we remind you about?" id="r-title"><input id="r-title" required maxLength={100} className="field" value={rem.title} onChange={(e) => setRem({ ...rem, title: e.target.value })} placeholder="e.g. Take iron tablet as advised" /></Field>
            <div className="grid grid-cols-2 gap-4"><Field label="Time" id="r-time"><input id="r-time" type="time" required className="field" value={rem.time} onChange={(e) => setRem({ ...rem, time: e.target.value })} /></Field>
              <Field label="Kind" id="r-kind"><select id="r-kind" className="field" value={rem.kind} onChange={(e) => setRem({ ...rem, kind: e.target.value })}><option value="medication">Medication</option><option value="water">Drink water</option><option value="checkup">Check-up</option><option value="other">Other</option></select></Field></div>
            <button disabled={pending} className="btn btn-ink">Add reminder</button>
          </form>
        </div>
      )}
    </div>
  );
}
