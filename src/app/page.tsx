import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenCheck, ClipboardCheck, HeartHandshake, Lock, MapPin, ShieldCheck, Sprout, Syringe, Stethoscope } from "lucide-react";
import { getT } from "@/lib/i18n-server";
import { IMG } from "@/lib/images";
import { listArticles, articleImage } from "@/lib/content";
import { WeekExplorer } from "@/components/WeekExplorer";
import { MapArt, ProgressRing, Arch } from "@/components/visuals";
import { MOODS } from "@/data/wellness";
import { Reveal } from "@/components/Reveal";
import { FACILITY_TYPES } from "@/lib/nepal";

export default async function Home() {
  const { t, lang } = await getT();
  const { items } = await listArticles({ limit: 4 });
  const [feature, ...rest] = items;
  return (
    <>
      {/* HERO — editorial, asymmetric */}
      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="absolute -right-40 -top-40 size-[640px] rounded-full bg-rose-soft/70" />
        <div aria-hidden className="absolute -left-24 bottom-0 size-72 rounded-full bg-lavender-soft" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-16">
          <div>
            <p className="eyebrow animate-rise">{t("hero.kicker")}</p>
            <h1 className="animate-rise mt-5 font-display text-[2.6rem] font-medium leading-[1.04] sm:text-6xl xl:text-7xl" style={{ animationDelay: ".08s" }}>{t("hero.title")}</h1>
            <p className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-ink-2" style={{ animationDelay: ".16s" }}>{t("hero.lead")}</p>
            <div className="animate-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: ".24s" }}>
              <Link href="/register" className="btn btn-primary">{t("cta.start")} <ArrowRight size={18} aria-hidden /></Link>
              <Link href="/discover/articles" className="btn btn-line text-ink">{t("cta.explore")}</Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-ink-2">
              <li className="flex items-center gap-2"><ShieldCheck size={18} className="text-lavender-deep" aria-hidden />WHO &amp; Nepal MoHP referenced</li>
              <li className="flex items-center gap-2"><Lock size={18} className="text-lavender-deep" aria-hidden />Private, encrypted diary</li>
              <li className="flex items-center gap-2"><HeartHandshake size={18} className="text-lavender-deep" aria-hidden />English &amp; नेपाली</li>
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Arch className="aspect-[4/5] w-full bg-sand shadow-[0_30px_60px_-30px_rgba(11,19,48,.5)]">
              <Image src={IMG.heroMother.src} alt={IMG.heroMother.alt} fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover object-[35%_50%]" />
            </Arch>
            <div className="absolute -bottom-6 -left-3 flex items-center gap-4 rounded-2xl bg-bone p-4 shadow-xl sm:-left-10">
              <ProgressRing value={24 / 40} size={92} stroke={8} label="24" sub="weeks" />
              <div className="pr-2"><p className="eyebrow">Second trimester</p><p className="font-display text-lg leading-snug">Baby is the size<br />of a corn cob</p></div>
            </div>
            <div className="absolute -right-2 top-10 hidden max-w-[11rem] rounded-xl bg-midnight px-4 py-3 text-sm text-paper shadow-xl sm:block">
              <p className="hand text-2xl leading-6 text-coral">“Today I felt her kick.”</p><p className="mt-1 text-xs text-paper/60">From a private diary</p>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNEY — typographic timeline */}
      <section className="bg-midnight text-paper">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <Reveal><h2 className="max-w-3xl font-display text-4xl leading-tight sm:text-5xl">{t("home.journey")}</h2></Reveal>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Pregnancy", "40 weeks of guidance, scans, nutrition and warning signs.", "/pregnancy"],
              ["02", "Birth preparation", "A simple plan: where, how, who, and what to pack.", "/discover/articles/birth-preparedness-plan"],
              ["03", "Newborn", "Feeding, bathing, safe sleep and the first vaccines.", "/baby/newborn-care"],
              ["04", "First year", "Growth, development, immunisation and your own recovery.", "/baby/development"],
            ].map(([n, h, p, href]) => (
              <li key={n} className="bg-midnight">
                <Link href={href} className="group block h-full p-7 transition-colors hover:bg-ink">
                  <span className="font-display text-6xl text-coral/90 num">{n}</span>
                  <h3 className="mt-6 font-display text-2xl">{h}</h3>
                  <p className="mt-2 text-paper/70">{p}</p>
                  <ArrowUpRight className="mt-5 text-paper/40 transition group-hover:translate-x-1 group-hover:text-coral" aria-hidden />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* EXPLORE PREGNANCY */}
      <section className="area-pregnancy mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Week by week</p>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{t("home.explore")}</h2>
            <p className="mt-5 text-ink-2">Slide through all 40 weeks to see how your baby grows. Add your last period date and the dashboard tells you exactly where you are today.</p>
            <ul className="mt-6 space-y-2 text-sm font-semibold">
              {["Trimester milestones", "Baby development & size", "Symptoms, nutrition and self-care", "Questions for your health worker"].map((x) => <li key={x} className="flex items-center gap-2"><Sprout size={16} className="text-coral-deep" aria-hidden />{x}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border border-ink/10 bg-white p-5 shadow-sm sm:p-8"><WeekExplorer compact initial={20} /></div>
        </div>
      </section>

      {/* MATERNAL HEALTH — photo + numbered list */}
      <section className="area-health bg-[#eef1f8]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]"><Image src={IMG.thali.src} alt={IMG.thali.alt} fill sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" /></div>
            <div className="absolute -bottom-5 right-4 max-w-[15rem] rounded-2xl bg-ink p-5 text-paper shadow-xl"><p className="font-display text-xl leading-snug">Dal, bhat, tarkari and saag — already a great start.</p></div>
          </div>
          <div>
            <p className="eyebrow">Maternal health</p>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{t("home.maternal")}</h2>
            <ol className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {[
                ["Nepali nutrition planner", "Meals for every trimester, vegetarian or not.", "/health/nutrition", Sprout],
                ["Antenatal care & appointments", "Calendar, reminders and medication notes you control.", "/health/appointments", ClipboardCheck],
                ["Warning signs, explained", "What to do, and when not to wait.", "/health/safety", Stethoscope],
              ].map(([h, p, href, I], i) => {
                const Icon = I as typeof Sprout;
                return (
                  <li key={h as string}>
                    <Link href={href as string} className="group flex items-start gap-5 py-5">
                      <span className="font-display text-3xl text-[var(--accent)] num">{i + 1}</span>
                      <span className="flex-1"><span className="block font-display text-2xl">{h as string}</span><span className="text-ink-2">{p as string}</span></span>
                      <Icon className="mt-1 shrink-0 text-slate transition group-hover:text-ink" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* MENTAL WELLNESS — diary page */}
      <section className="area-diary bg-lavender-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow">Mental wellness</p>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{t("home.mind")}</h2>
            <p className="mt-5 max-w-lg text-lg text-ink-2">Write freely. Note how you feel with colour, not clinical scores. Look back on your month the way you would turn the pages of a notebook. Entries are encrypted, and not even administrators can read them.</p>
            <Link href="/health/wellness" className="btn btn-ink mt-8">Open my diary <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <div className="relative">
            <div className="paper paper-margin -rotate-1 rounded-sm p-8 pl-12 shadow-[0_24px_50px_-24px_rgba(42,33,80,.5)]">
              <p className="hand text-lg text-rose-deep">Tuesday evening</p>
              <p className="diary-text">Dhido with ghee for dinner, finally something stayed down. Ama called and I cried a little, the good kind.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {MOODS.slice(0, 4).map((m) => <span key={m.key} className="rounded-full px-3 py-1 text-sm font-semibold" style={{ background: m.color, color: m.ink }}>{lang === "ne" ? m.ne : t(`mood.${m.key}`)}</span>)}
              </div>
            </div>
            <div className="absolute -bottom-6 -left-2 rotate-2 rounded-sm bg-butter px-4 py-3 shadow-lg"><p className="hand text-xl text-midnight">What am I grateful for today?</p></div>
          </div>
        </div>
      </section>

      {/* BABY CARE — full-bleed */}
      <section className="area-baby relative isolate overflow-hidden bg-midnight text-paper">
        <Image src={IMG.feeding.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/80 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6">
          <p className="eyebrow !text-butter">Baby care</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">{t("home.baby")}</h2>
          <div className="mt-12 grid max-w-3xl gap-x-10 gap-y-6 sm:grid-cols-2">
            {[
              ["Breastfeeding", "Latch, positions, storage, and when to seek help.", "/baby/breastfeeding"],
              ["Newborn hygiene", "Bathing, cord care, safe sleep and danger signs.", "/baby/newborn-care"],
              ["Vaccination", "Nepal's immunisation schedule with your own tracker.", "/baby/vaccination"],
              ["Infant development", "Milestones from newborn to twelve months.", "/baby/development"],
            ].map(([h, p, href]) => (
              <Link key={h} href={href} className="group border-t border-butter/40 pt-4">
                <span className="flex items-center justify-between font-display text-2xl">{h}<ArrowUpRight size={20} className="text-butter transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden /></span>
                <span className="mt-1 block text-paper/70">{p}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HEALTHCARE FINDER */}
      <section className="area-discover mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Nepal healthcare finder</p>
          <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{t("home.find")}</h2>
          <p className="mt-5 max-w-lg text-lg text-ink-2">Share your location only when you choose to, and see maternity and general healthcare facilities on an OpenStreetMap-based map, with routes, distance and travel time. Listings are clearly marked verified or unverified.</p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">{Object.values(FACILITY_TYPES).map((f) => <li key={f.en} className="rounded-full border border-ink/15 px-3 py-1">{lang === "ne" ? f.ne : f.en}</li>)}</ul>
          <Link href="/discover/find-care" className="btn btn-ink mt-8"><MapPin size={18} aria-hidden /> Find healthcare near me</Link>
        </div>
        <MapArt className="drop-shadow-2xl" />
      </section>

      {/* ARTICLES — editorial list */}
      <section className="border-y border-ink/10 bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <div className="flex items-end justify-between gap-4"><h2 className="max-w-2xl font-display text-4xl leading-tight sm:text-5xl">{t("home.read")}</h2><Link href="/discover/articles" className="hidden font-semibold underline sm:block">All guides</Link></div>
          {feature && (
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
              <Link href={`/discover/articles/${feature.slug}`} className="group">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl"><Image src={articleImage(feature.image).src} alt={articleImage(feature.image).alt} fill sizes="(min-width:1024px) 55vw, 95vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" /></div>
                <p className="eyebrow mt-5">{feature.category}</p>
                <h3 className="mt-2 font-display text-3xl leading-snug group-hover:underline">{feature.title}</h3>
                <p className="mt-2 text-ink-2">{feature.description}</p>
              </Link>
              <ul className="divide-y divide-ink/10 self-start border-y border-ink/10">
                {rest.map((a) => (
                  <li key={a.slug}><Link href={`/discover/articles/${a.slug}`} className="group block py-5"><p className="eyebrow">{a.category} · {a.readMin} {t("common.minRead")}</p><h3 className="mt-1 font-display text-xl leading-snug group-hover:underline">{a.title}</h3></Link></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* TRUST */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <h2 className="font-display text-4xl sm:text-5xl">{t("home.trust")}</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {[
            [BookOpenCheck, "Referenced, not invented", "Content cites WHO, UNICEF, Nepal's Ministry of Health and Population and the Department of Health Services. Every article lists its references and review date."],
            [Syringe, "Dated and transparent", "Articles show the date of the last review and whether a clinician has signed it off. Vaccination and contact information show their verification date."],
            [Lock, "Private by design", "Diary entries are encrypted and visible only to you. You can export or delete everything, any time."],
          ].map(([I, h, p]) => {
            const Icon = I as typeof Lock;
            return <div key={h as string} className="border-t-2 border-ink pt-5"><Icon className="text-coral-deep" aria-hidden /><h3 className="mt-4 font-display text-2xl">{h as string}</h3><p className="mt-2 text-ink-2">{p as string}</p></div>;
          })}
        </div>
        <p className="mt-10 text-sm text-slate">Pregnancy Guide Nepal provides educational information and does not replace a doctor, nurse or midwife. In an emergency call 102 or go to the nearest hospital. <Link href="/about" className="font-semibold underline">How we review content</Link></p>
      </section>
    </>
  );
}
