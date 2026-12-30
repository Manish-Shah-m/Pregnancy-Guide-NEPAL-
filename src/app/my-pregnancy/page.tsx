import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookHeart, CalendarPlus, CheckCircle2, ClipboardList, Droplets, MapPin, ShieldAlert, Utensils } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getT } from "@/lib/i18n-server";
import { connectDB } from "@/lib/db";
import { JournalEntry, MoodEntry } from "@/lib/models";
import { getAppointments, getBookmarkSlugs, getProfile, getReminders, getVaccinationRecords, type Appt } from "@/lib/queries";
import { listArticles } from "@/lib/content";
import { addDays, babyAge, computePregnancy, diffDays, todayKey } from "@/lib/pregnancy";
import { getWeek, TRIMESTERS } from "@/data/weeks";
import { MEALS, TRIMESTER_FOCUS } from "@/data/nutrition";
import { DEVELOPMENT, VACCINES } from "@/data/baby";
import { POSTPARTUM_SIGNS } from "@/data/safety";
import { ProgressRing } from "@/components/visuals";
import { VerifyBanner } from "@/components/VerifyBanner";
import { ReopenButton } from "@/components/PregnancyForms";
import { digits, fmtDate } from "@/lib/utils";

export const metadata: Metadata = { title: "My dashboard" };

const ago = (d?: Date | string | null, today = todayKey()) => {
  if (!d) return null;
  const k = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date(d));
  const n = diffDays(today, k);
  return n <= 0 ? "today" : n === 1 ? "yesterday" : `${n} days ago`;
};

export default async function Page() {
  const user = await requireUser("/my-pregnancy");
  const { t, lang } = await getT();
  const [profile, appts, reminders, saved] = await Promise.all([getProfile(user._id), getAppointments(user._id), getReminders(user._id), getBookmarkSlugs(user._id)]);
  await connectDB();
  const [lastJournal, lastMood] = await Promise.all([JournalEntry.findOne({ userId: user._id }).sort({ at: -1 }).select("at").lean(), MoodEntry.findOne({ userId: user._id }).sort({ at: -1 }).select("at").lean()]);
  const savedArticles = saved.length ? (await listArticles({ slugs: saved.slice(0, 4), limit: 4 })).items : [];
  const now = Date.now();
  const upcoming = appts.filter((a) => a.status === "scheduled" && new Date(a.date).getTime() > now - 3600_000).slice(0, 3);
  const lastDone = [...appts].reverse().find((a) => a.status === "completed");
  const first = user.name.split(" ")[0];
  const today = todayKey();
  const greeting = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="font-display text-xl text-paper/80">{t("dash.welcome")}, {first}.</p>
    </div>
  );

  const calc = profile ? computePregnancy(profile) : null;

  // ---------- Not set up yet ----------
  if (!profile || !calc) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        {!user.emailVerifiedAt && <div className="mb-8 text-left"><VerifyBanner /></div>}
        <p className="eyebrow">{t("dash.welcome")}, {first}</p>
        <h1 className="mt-3 font-display text-5xl leading-tight">Let&apos;s set up your pregnancy.</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink-2">Add the first day of your last period or your due date. It takes less than a minute and unlocks your week, trimester and personalised guidance.</p>
        <Link href="/my-pregnancy/setup" className="btn btn-primary mt-8">{t("dash.setup")} <ArrowRight size={18} aria-hidden /></Link>
        <p className="mt-6 text-sm text-slate">Already a new mother? You can enter your baby&apos;s birth date on the same page.</p>
      </div>
    );
  }

  const activity = [
    lastJournal && { icon: BookHeart, text: `Last diary page ${ago(lastJournal.at as Date, today)}` },
    lastMood && { icon: CheckCircle2, text: `Last mood check-in ${ago(lastMood.at as Date, today)}` },
    lastDone && { icon: ClipboardList, text: `Completed: ${lastDone.title}` },
  ].filter(Boolean) as { icon: typeof BookHeart; text: string }[];

  // ---------- Postnatal ----------
  if (profile.status === "delivered" && profile.birthDate) {
    const age = babyAge(profile.birthDate, today);
    const records = await getVaccinationRecords(user._id);
    const done = new Set(records.map((r) => r.key));
    const dueList = VACCINES.filter((v) => !done.has(v.key)).map((v) => ({ v, due: addDays(profile.birthDate!, v.dueWeeks * 7) })).slice(0, 3);
    const stage = age.months < 1 ? DEVELOPMENT[0] : age.months < 4 ? DEVELOPMENT[1] : age.months < 7 ? DEVELOPMENT[2] : age.months < 10 ? DEVELOPMENT[3] : DEVELOPMENT[4];
    const ppWeeks = Math.floor(age.days / 7);
    return (
      <div>
        <section className="area-baby bg-midnight text-paper">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div className="space-y-5">
              {greeting}
              {!user.emailVerifiedAt && <VerifyBanner />}
              <p className="eyebrow !text-butter">Postnatal support</p>
              <h1 className="font-display text-5xl leading-none sm:text-7xl">{profile.babyName ? `${profile.babyName} is` : "Your baby is"} <span className="italic text-butter num">{age.months >= 2 ? `${digits(age.months, lang)} months` : `${digits(age.weeks, lang)} weeks`}</span> old.</h1>
              <p className="text-paper/70">Born {fmtDate(profile.birthDate, lang, { day: "numeric", month: "long", year: "numeric" })} · you are {ppWeeks} weeks into postpartum recovery.</p>
              <div className="flex flex-wrap gap-3"><Link href="/baby/vaccination" className="btn btn-primary">Vaccination tracker</Link><Link href="/health/wellness" className="btn btn-line text-paper">Open my diary</Link></div>
            </div>
            <div className="rounded-2xl bg-white/10 p-6"><p className="eyebrow !text-butter">Development · {stage.label}</p><ul className="mt-3 space-y-1.5 text-sm">{stage.physical.slice(0, 3).map((x) => <li key={x}>• {x}</li>)}</ul><Link href="/baby/development" className="mt-4 inline-block text-sm font-semibold text-butter underline">See all milestones</Link></div>
          </div>
        </section>
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3">
          <section aria-labelledby="vac" className="lg:col-span-2"><h2 id="vac" className="font-display text-3xl">Next vaccines</h2>
            <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
              {dueList.map(({ v, due }) => { const d = diffDays(due, today); return (
                <li key={v.key} className="flex items-center justify-between gap-4 py-4"><div><p className="font-semibold">{v.name}</p><p className="text-sm text-slate">{v.ageLabel} · {v.protects}</p></div>
                  <span className={`rounded-full px-3 py-1 text-sm font-bold ${d < 0 ? "bg-coral-soft text-coral-deep" : "bg-butter/60"}`}>{d < 0 ? `${-d} days overdue` : d === 0 ? "Due today" : `In ${d} days`}</span></li>); })}
              {dueList.length === 0 && <li className="py-4 text-slate">All scheduled vaccines are recorded. Thank you for keeping your baby protected.</li>}
            </ul>
            <p className="mt-3 text-sm text-slate">Due dates are calculated from the national schedule. Always follow your health worker&apos;s advice.</p>
          </section>
          <section aria-labelledby="mom"><h2 id="mom" className="font-display text-3xl">For you</h2>
            <ul className="mt-4 space-y-3">{[["Postpartum recovery", "/baby/postpartum"], ["Breastfeeding support", "/baby/breastfeeding"], ["Newborn care", "/baby/newborn-care"], ["How are you feeling?", "/health/wellness"]].map(([l, h]) => <li key={h}><Link href={h} className="flex items-center justify-between rounded-xl border border-ink/15 px-4 py-3 font-semibold hover:bg-paper">{l}<ArrowRight size={16} aria-hidden /></Link></li>)}</ul>
          </section>
          <section aria-labelledby="warn" className="rounded-2xl border-2 border-coral bg-coral-soft/50 p-6 lg:col-span-2"><h2 id="warn" className="flex items-center gap-2 font-display text-2xl"><ShieldAlert className="text-coral-deep" aria-hidden />Seek care urgently if you notice</h2>
            <ul className="mt-3 grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">{POSTPARTUM_SIGNS.map((s) => <li key={s}>• {s}</li>)}</ul></section>
          <section><h2 className="font-display text-2xl">Recent activity</h2><ul className="mt-3 space-y-2 text-sm text-ink-2">{activity.map((a) => <li key={a.text} className="flex items-center gap-2"><a.icon size={16} aria-hidden />{a.text}</li>)}{!activity.length && <li>Nothing yet.</li>}</ul><div className="mt-6"><ReopenButton /></div></section>
        </div>
      </div>
    );
  }

  // ---------- Pregnant ----------
  const week = getWeek(calc.contentWeek);
  const tri = TRIMESTERS[calc.trimester - 1];
  const focus = TRIMESTER_FOCUS[calc.trimester];
  const seed = Math.abs(diffDays(today, "2024-01-01"));
  const picks = (["breakfast", "lunch", "snack", "dinner"] as const).map((slot) => {
    const pool = MEALS.filter((m) => m.slot === slot && m.diets.includes(profile.diet) && (!m.trimesters || m.trimesters.includes(calc.trimester)));
    return pool[seed % pool.length];
  }).filter(Boolean);
  const related = (await listArticles({ category: calc.trimester === 3 ? "Maternal Health" : "Pregnancy", limit: 3 })).items;

  return (
    <div>
      <section className="bg-midnight text-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[auto_1fr_1fr] lg:items-center">
          <ProgressRing value={calc.progress} size={190} stroke={14} label={`${calc.progress >= 1 ? 40 : Math.round(calc.progress * 100)}%`} sub="complete" track="rgba(255,255,255,.14)" textColor="#fcfaf6" />
          <div className="space-y-4">
            {greeting}
            {!user.emailVerifiedAt && <VerifyBanner />}
            <h1 className="font-display text-6xl leading-none sm:text-8xl"><span className="text-paper/60 text-3xl sm:text-4xl">{t("dash.week")}</span> <span className="num">{digits(calc.weeks, lang)}</span><span className="text-3xl text-paper/60 sm:text-4xl"> · {t("dash.day")} <span className="num">{digits(calc.days, lang)}</span></span></h1>
            <p className="text-lg text-paper/80">{tri.title}, {t("dash.trimester").toLowerCase()} <span className="num">{digits(calc.trimester, lang)}</span> · {t("dash.due")}: <b className="text-white">{fmtDate(calc.edd, lang, { day: "numeric", month: "long", year: "numeric" })}</b> · <span className="num">{digits(Math.abs(calc.daysLeft), lang)}</span> {calc.overdue ? "days past" : t("dash.daysLeft")}</p>
            <p className="text-xs text-paper/55">{t("dash.estimate")}</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-6">
            <p className="eyebrow !text-coral">{t("dash.baby")}</p>
            <p className="mt-2 font-display text-2xl italic">{week.lengthCm ? `Size of a ${week.size.toLowerCase()}` : week.size}</p>
            <p className="mt-2 line-clamp-4 text-sm text-paper/75">{week.development}</p>
            <Link href={`/pregnancy/week/${calc.contentWeek}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-coral underline">Week {calc.contentWeek} in full <ArrowRight size={14} aria-hidden /></Link>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-12">
          <section aria-labelledby="appt">
            <div className="flex items-end justify-between"><h2 id="appt" className="font-display text-3xl">{t("dash.upcoming")}</h2><Link href="/health/appointments" className="flex items-center gap-1 text-sm font-semibold underline"><CalendarPlus size={16} aria-hidden />Manage</Link></div>
            {upcoming.length ? <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">{upcoming.map((a: Appt) => (
              <li key={a._id} className="flex items-center gap-5 py-4"><div className="w-16 shrink-0 rounded-lg bg-coral-soft py-2 text-center"><p className="text-xs font-bold uppercase text-coral-deep">{fmtDate(a.date, lang, { month: "short" })}</p><p className="font-display text-2xl leading-none num">{fmtDate(a.date, lang, { day: "numeric" })}</p></div>
                <div><p className="font-semibold">{a.title}</p><p className="text-sm text-slate">{fmtDate(a.date, lang, { weekday: "short", hour: "2-digit", minute: "2-digit" })}{a.facility ? ` · ${a.facility}` : ""}</p></div></li>))}</ul>
              : <p className="mt-4 rounded-xl bg-paper p-5 text-ink-2">{t("dash.noAppt")} Nepal&apos;s safe motherhood protocol suggests antenatal visits around the 4th, 6th, 8th and 9th months. <Link href="/health/appointments" className="font-semibold underline">Add one</Link>.</p>}
            {reminders.filter((r) => r.active).length > 0 && (<div className="mt-6"><h3 className="eyebrow">{t("dash.reminders")}</h3><ul className="mt-2 flex flex-wrap gap-2">{reminders.filter((r) => r.active).map((r) => <li key={r._id} className="rounded-full border border-ink/15 px-3 py-1.5 text-sm"><b className="num">{r.time}</b> {r.title}</li>)}</ul></div>)}
          </section>

          <section aria-labelledby="eat">
            <div className="flex items-end justify-between"><h2 id="eat" className="font-display text-3xl">{t("dash.nutrition")}</h2><Link href="/health/nutrition" className="flex items-center gap-1 text-sm font-semibold underline"><Utensils size={16} aria-hidden />Meal planner</Link></div>
            <p className="mt-2 text-ink-2">{focus.title}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">{picks.map((m) => <li key={m.id} className="rounded-xl bg-[#eef1f8] p-4"><p className="eyebrow !text-[#2f4d8a]">{m.slot}</p><p className="mt-1 font-semibold">{m.name}</p><p className="text-sm text-ink-2">{m.goodFor.slice(0, 3).join(" · ")}</p></li>)}</ul>
            <p className="mt-3 flex items-center gap-2 text-sm text-slate"><Droplets size={16} aria-hidden />Keep sipping safe water through the day.</p>
          </section>

          <section aria-labelledby="read"><h2 id="read" className="font-display text-3xl">Chosen for week {calc.contentWeek}</h2>
            <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">{related.map((a) => <li key={a.slug}><Link href={`/discover/articles/${a.slug}`} className="group flex items-center justify-between gap-4 py-4"><span><span className="eyebrow block">{a.category}</span><span className="font-display text-xl group-hover:underline">{a.title}</span></span><ArrowRight size={18} aria-hidden /></Link></li>)}</ul></section>
        </div>

        <aside className="space-y-10">
          <Link href="/health/safety" className="block rounded-2xl border-2 border-coral bg-coral-soft/50 p-5"><span className="flex items-center gap-2 font-display text-xl"><ShieldAlert className="text-coral-deep" aria-hidden />Know the warning signs</span><span className="mt-1 block text-sm text-ink-2">Bleeding, severe headache, reduced movements… what to do and when not to wait. Ambulance <b>102</b>.</span></Link>
          <section aria-labelledby="short"><h2 id="short" className="font-display text-2xl">Shortcuts</h2>
            <ul className="mt-3 space-y-2">{[[BookHeart, "Write in my diary", "/health/wellness"], [MapPin, "Find care near me", "/discover/find-care"], [ClipboardList, "My appointments", "/health/appointments"]].map(([I, l, h]) => { const Icon = I as typeof BookHeart; return <li key={h as string}><Link href={h as string} className="flex items-center gap-3 rounded-xl border border-ink/15 px-4 py-3 font-semibold hover:bg-paper"><Icon size={18} className="text-coral-deep" aria-hidden />{l as string}</Link></li>; })}</ul></section>
          <section aria-labelledby="saved"><h2 id="saved" className="font-display text-2xl">{t("dash.saved")}</h2>
            {savedArticles.length ? <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">{savedArticles.map((a) => <li key={a.slug}><Link href={`/discover/articles/${a.slug}`} className="block py-3 font-semibold hover:underline">{a.title}</Link></li>)}</ul> : <p className="mt-3 text-sm text-slate">Bookmark articles to find them here.</p>}</section>
          <section aria-labelledby="act"><h2 id="act" className="font-display text-2xl">Recent activity</h2><ul className="mt-3 space-y-2 text-sm text-ink-2">{activity.map((a) => <li key={a.text} className="flex items-center gap-2"><a.icon size={16} aria-hidden />{a.text}</li>)}{!activity.length && <li>Nothing yet. Your diary and appointments will show here.</li>}</ul></section>
        </aside>
      </div>
    </div>
  );
}
