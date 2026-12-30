"use client";
import Link from "next/link";
import { useActionState, useMemo, useState } from "react";
import { savePregnancyAction } from "@/actions/pregnancy";
import { computePregnancy, validatePregnancyInput } from "@/lib/pregnancy";
import { PROVINCES } from "@/lib/nepal";
import { getWeek, TRIMESTERS } from "@/data/weeks";
import { fmtDate } from "@/lib/utils";
import { Field, Notice, Submit } from "./ui";
import { ProgressRing } from "./visuals";
import { useI18n } from "./I18nProvider";
import type { State } from "@/actions/util";

type Initial = { lmp?: string; edd?: string; eddProvided?: boolean; diet?: string; firstPregnancy?: boolean; province?: string; district?: string };

export function TrackerForm({ initial = {}, save = false }: { initial?: Initial; save?: boolean }) {
  const { lang } = useI18n();
  const [lmp, setLmp] = useState(initial.lmp ?? "");
  const [edd, setEdd] = useState(initial.eddProvided ? initial.edd ?? "" : "");
  const [province, setProvince] = useState(initial.province ?? "");
  const [state, action] = useActionState<State, FormData>(savePregnancyAction, {});
  const error = useMemo(() => (lmp || edd ? validatePregnancyInput(lmp || undefined, edd || undefined) : null), [lmp, edd]);
  const calc = useMemo(() => {
    if (error || (!lmp && !edd)) return null;
    const effective = edd ? { edd } : { lmp };
    return computePregnancy(effective);
  }, [lmp, edd, error]);

  const body = (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field label="First day of your last period (LMP)" id="lmp" hint="If you are not sure, leave it empty and use your due date.">
        <input id="lmp" name="lmp" type="date" value={lmp} onChange={(e) => setLmp(e.target.value)} className="field" />
      </Field>
      <Field label="Due date, if a doctor has told you" id="edd" hint="A due date confirmed by ultrasound is used first.">
        <input id="edd" name="edd" type="date" value={edd} onChange={(e) => setEdd(e.target.value)} className="field" />
      </Field>
      {save && (
        <>
          <Field label="Which foods do you eat?" id="diet">
            <select id="diet" name="diet" defaultValue={initial.diet ?? "veg"} className="field">
              <option value="veg">Vegetarian</option><option value="egg">Vegetarian + eggs</option><option value="nonveg">Non-vegetarian</option>
            </select>
          </Field>
          <label className="flex items-center gap-3 self-end pb-3 text-sm font-semibold"><input type="checkbox" name="firstPregnancy" defaultChecked={initial.firstPregnancy} className="size-5 accent-[#c4492f]" />This is my first pregnancy</label>
          <Field label="Province" id="province" hint="Optional. Used to set your healthcare finder area.">
            <select id="province" name="province" value={province} onChange={(e) => setProvince(e.target.value)} className="field"><option value="">Select…</option>{Object.entries(PROVINCES).map(([p, v]) => <option key={p} value={p}>{lang === "ne" ? v.ne : p}</option>)}</select>
          </Field>
          <Field label="District" id="district">
            <select id="district" name="district" defaultValue={initial.district ?? ""} key={province} className="field"><option value="">Select…</option>{(PROVINCES[province]?.districts ?? []).map((d) => <option key={d}>{d}</option>)}</select>
          </Field>
        </>
      )}
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
      {save ? <form action={action} className="space-y-6">{body}<Notice state={state} /><Submit>Save and see my dashboard</Submit></form> : <div className="space-y-6">{body}</div>}
      <div className="rounded-3xl bg-midnight p-7 text-paper" aria-live="polite">
        {error && <p className="rounded-lg bg-coral/20 p-3 text-sm font-semibold text-coral">{error}</p>}
        {!calc && !error && <p className="text-paper/70">Enter a date to see your estimated due date, current week and trimester.</p>}
        {calc && (
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <ProgressRing value={calc.progress} size={170} stroke={12} label={`${calc.weeks}w ${calc.days}d`} sub={`Trimester ${calc.trimester}`} track="rgba(255,255,255,.14)" textColor="#fcfaf6" />
            <dl className="space-y-3 text-sm">
              <div><dt className="eyebrow !text-coral">Estimated due date</dt><dd className="font-display text-2xl">{fmtDate(calc.edd, lang, { day: "numeric", month: "long", year: "numeric" })}</dd></div>
              <div><dt className="eyebrow !text-coral">Today</dt><dd>Week <b className="num">{calc.contentWeek}</b>, day <b className="num">{calc.days}</b> · {TRIMESTERS[calc.trimester - 1].title}</dd></div>
              <div><dt className="eyebrow !text-coral">{calc.overdue ? "Past due date" : "To go"}</dt><dd className="num">{calc.overdue ? `${calc.totalDays - 280} days` : `${calc.daysLeft} days`}</dd></div>
              <div><dd className="text-paper/70">Baby is about the size of a {getWeek(calc.contentWeek).size.toLowerCase()}. <Link href={`/pregnancy/week/${calc.contentWeek}`} className="font-semibold text-coral underline">Read this week</Link></dd></div>
            </dl>
          </div>
        )}
        <p className="mt-6 border-t border-white/10 pt-4 text-xs text-paper/60">These dates are estimates calculated with Naegele&apos;s rule (LMP + 280 days). Only a qualified health professional can confirm your due date.</p>
        {!save && <Link href="/register" className="btn btn-primary mt-4">Create an account to save this</Link>}
      </div>
    </div>
  );
}
