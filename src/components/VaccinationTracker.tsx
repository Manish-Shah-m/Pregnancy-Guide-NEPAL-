"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, RotateCcw } from "lucide-react";
import { VACCINES } from "@/data/baby";
import { setVaccineAction } from "@/actions/health";
import { addDays, diffDays, todayKey } from "@/lib/pregnancy";
import { cn, fmtDate } from "@/lib/utils";
import { useI18n } from "./I18nProvider";

export function VaccinationTracker({ birthDate, records, loggedIn }: { birthDate?: string; records: { key: string; givenOn: string }[]; loggedIn: boolean }) {
  const { lang } = useI18n();
  const router = useRouter();
  const [pending, start] = useTransition();
  const [err, setErr] = useState("");
  const done = new Map(records.map((r) => [r.key, r.givenOn]));
  const today = todayKey();
  const groups = VACCINES.reduce<Record<string, typeof VACCINES>>((a, v) => ((a[v.ageLabel] ??= []).push(v), a), {});
  const mark = (key: string, on: string | null) => start(async () => { const r = await setVaccineAction(key, on); if (r.ok === false) setErr(r.error ?? ""); else router.refresh(); });
  const completed = VACCINES.filter((v) => done.has(v.key)).length;

  return (
    <div>
      {loggedIn && birthDate && <p className="mb-6 rounded-xl bg-butter/50 px-4 py-3 font-semibold"><span className="num">{completed}</span> of <span className="num">{VACCINES.length}</span> routine doses recorded. Due dates are counted from the birth date {fmtDate(birthDate, lang)}.</p>}
      {loggedIn && !birthDate && <p className="mb-6 rounded-xl bg-butter/50 px-4 py-3">Add your baby&apos;s birth date in <a href="/my-pregnancy/setup" className="font-semibold underline">your profile</a> to see due dates and reminders.</p>}
      {!loggedIn && <p className="mb-6 rounded-xl bg-butter/50 px-4 py-3"><a href="/login?next=/baby/vaccination" className="font-semibold underline">Sign in</a> to track your baby&apos;s completed vaccines and see due dates.</p>}
      {err && <p role="alert" className="err mb-3">{err}</p>}
      <div className="space-y-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10">
        {Object.entries(groups).map(([age, vs]) => (
          <section key={age} className="grid gap-4 bg-bone p-5 sm:grid-cols-[150px_1fr] sm:p-6">
            <div><h3 className="font-display text-2xl">{age}</h3>{birthDate && <p className="num text-sm text-slate">{fmtDate(addDays(birthDate, vs[0].dueWeeks * 7), lang)}</p>}</div>
            <ul className="divide-y divide-ink/10">
              {vs.map((v) => {
                const given = done.get(v.key);
                const due = birthDate ? addDays(birthDate, v.dueWeeks * 7) : null;
                const d = due ? diffDays(due, today) : null;
                const status = given ? "done" : d === null ? "none" : d < 0 ? "overdue" : d <= 14 ? "soon" : "later";
                return (
                  <li key={v.key} className="flex flex-wrap items-center gap-3 py-3">
                    <div className="min-w-0 flex-1"><p className="font-semibold">{v.name}</p><p className="text-sm text-ink-2">Protects against: {v.protects}</p><p className="text-xs text-slate">{v.dose} · {v.route}</p></div>
                    {status === "done" && <span className="rounded-full bg-[#e8eef9] px-3 py-1 text-xs font-bold">Given {fmtDate(given!, lang)}</span>}
                    {status === "overdue" && <span className="rounded-full bg-coral-soft px-3 py-1 text-xs font-bold text-coral-deep">Overdue · ask your health worker</span>}
                    {status === "soon" && <span className="rounded-full bg-butter px-3 py-1 text-xs font-bold">{d === 0 ? "Due today" : `Due in ${d} days`}</span>}
                    {loggedIn && (given ? <button disabled={pending} onClick={() => mark(v.key, null)} className="grid size-10 place-items-center rounded-full hover:bg-black/5" aria-label={`Undo ${v.name}`}><RotateCcw size={16} /></button>
                      : <button disabled={pending} onClick={() => mark(v.key, today)} className="btn btn-line !min-h-10 !px-3 text-sm"><Check size={16} aria-hidden />Mark given today</button>)}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <p className={cn("mt-3 text-xs text-slate")}>&ldquo;Mark given today&rdquo; records today&apos;s date. Check your immunisation card for exact dates.</p>
    </div>
  );
}
