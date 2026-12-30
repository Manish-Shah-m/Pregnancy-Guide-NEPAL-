import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getJournal, getMoods } from "@/lib/queries";
import { JournalComposer, MoodCheckIn, MoodDot } from "@/components/DiaryWrite";
import { getT } from "@/lib/i18n-server";
import { fmtDate } from "@/lib/utils";

export default async function Page() {
  const user = await requireUser("/health/wellness");
  const { lang, t } = await getT();
  const [entries, moods] = await Promise.all([getJournal(user._id, 6), getMoods(user._id, 5)]);
  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
      <div className="space-y-8">
        <MoodCheckIn />
        <JournalComposer />
      </div>
      <aside className="space-y-8">
        <section aria-labelledby="rp"><h2 id="rp" className="hand text-4xl text-[#2a2150]">Recent pages</h2>
          <ul className="mt-3 space-y-3">{entries.map((e) => (
            <li key={e._id}><Link href="/health/wellness/pages" className="block rounded-2xl bg-[#fbf6ec] p-4 shadow-sm hover:shadow-md">
              <span className="flex items-center gap-2 text-xs font-bold text-[#5f4488]"><MoodDot mood={e.mood} />{fmtDate(e.at, lang, { weekday: "short", day: "numeric", month: "short" })}</span>
              <span className="hand mt-1 block text-2xl leading-tight">{e.title || e.body.slice(0, 36)}</span><span className="line-clamp-2 text-sm text-ink-2">{e.body}</span></Link></li>))}
            {!entries.length && <li className="rounded-2xl bg-white/50 p-5 text-[#5f4488]"><span className="hand text-2xl">A blank page is a good start.</span></li>}</ul>
          {entries.length > 0 && <Link href="/health/wellness/pages" className="mt-3 inline-block font-semibold underline">Browse all my pages</Link>}
        </section>
        {moods.length > 0 && (<section aria-labelledby="rc"><h2 id="rc" className="hand text-3xl text-[#2a2150]">Latest check-ins</h2>
          <ul className="mt-3 flex flex-wrap gap-2">{moods.map((m) => <li key={m._id} className="flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-sm font-semibold"><MoodDot mood={m.mood} />{t(`mood.${m.mood}`)} <span className="font-normal text-slate">{fmtDate(m.at, lang, { day: "numeric", month: "short" })}</span></li>)}</ul></section>)}
        <div className="rounded-2xl bg-[#2a2150] p-5 text-white"><p className="hand text-2xl text-butter">Feeling heavy?</p><p className="mt-1 text-sm text-white/80">You don&apos;t have to carry it alone. Breathing exercises and support numbers are a tap away.</p><Link href="/health/wellness/care" className="mt-3 inline-block font-semibold text-butter underline">Care &amp; calm</Link></div>
      </aside>
    </div>
  );
}
