"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Baby, Compass, HeartPulse, House, CalendarHeart, Menu, X, User, Languages, Phone, WifiOff } from "lucide-react";
import { LogoMark } from "./Logo";
import { useI18n } from "./I18nProvider";
import { setLanguageAction } from "@/actions/account";
import { logoutAction } from "@/actions/auth";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/", key: "nav.home", Icon: House, match: (p: string) => p === "/" },
  { href: "/my-pregnancy", key: "nav.pregnancy", Icon: CalendarHeart, match: (p: string) => p.startsWith("/my-pregnancy") || p.startsWith("/pregnancy") },
  { href: "/health", key: "nav.health", Icon: HeartPulse, match: (p: string) => p.startsWith("/health") },
  { href: "/baby", key: "nav.baby", Icon: Baby, match: (p: string) => p.startsWith("/baby") },
  { href: "/discover", key: "nav.discover", Icon: Compass, match: (p: string) => p.startsWith("/discover") },
];

export function LangSwitch({ className }: { className?: string }) {
  const { lang } = useI18n();
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <div className={cn("inline-flex items-center rounded-full border border-current/25 p-0.5 text-xs font-bold", className)} role="group" aria-label="Language">
      <Languages size={14} className="mx-1.5 opacity-60" aria-hidden />
      {(["en", "ne"] as const).map((l) => (
        <button key={l} lang={l} aria-pressed={lang === l} disabled={pending}
          onClick={() => start(async () => { await setLanguageAction(l); router.refresh(); })}
          className={cn("min-h-8 rounded-full px-2.5 transition-colors", lang === l ? "bg-ink text-bone" : "hover:bg-black/5")}>
          {l === "en" ? "EN" : "नेपा"}
        </button>
      ))}
    </div>
  );
}

export function SiteHeader({ session }: { session: { name: string; role: string } | null }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const staff = session && (session.role === "admin" || session.role === "editor");

  return (
    <>
      <div className="no-print bg-midnight text-paper text-[13px]">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] items-center gap-2 px-4 py-1.5 sm:px-6">
          <Link href="/health/safety" className="flex items-center gap-2 justify-self-start font-medium hover:underline">
            <Phone size={13} aria-hidden /> <span className="hidden sm:inline">{t("foot.emergency")}: </span><span>Ambulance <b className="num text-coral">102</b></span>
          </Link>
          <p className="text-center text-[10px] leading-tight sm:text-xs">This website provides general information and is not a substitute for professional medical advice.</p>
          <LangSwitch className="justify-self-end text-paper" />
        </div>
      </div>
      <header className="no-print sticky top-0 z-40 border-b border-ink/10 bg-bone/90 backdrop-blur supports-[backdrop-filter]:bg-bone/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Pregnancy Guide Nepal — home">
            <LogoMark />
            <span className="font-display text-[1.15rem] font-semibold leading-none tracking-tight">Pregnancy Guide <span className="text-coral-deep italic">Nepal</span></span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {ITEMS.map(({ href, key, match }) => {
              const active = match(pathname);
              return (
                <Link key={href} href={href} aria-current={active ? "page" : undefined}
                  className="relative rounded-full px-4 py-2 text-[15px] font-semibold text-ink-2 hover:text-ink">
                  {t(key)}
                  {active && <motion.span layoutId="nav-dot" className="absolute inset-x-4 -bottom-0.5 h-[3px] rounded-full bg-coral" />}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            {staff && <Link href="/admin" className="hidden rounded-full border border-ink/20 px-3 py-1.5 text-sm font-semibold hover:bg-ink hover:text-bone sm:block">{t("nav.admin")}</Link>}
            {session ? (
              <Link href="/account" className="flex items-center gap-2 rounded-full bg-ink py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-bone hover:bg-ink-2">
                <span className="grid size-8 place-items-center rounded-full bg-lavender text-ink">{(session.name[0] || "U").toUpperCase()}</span>
                <span className="hidden max-w-24 truncate sm:inline">{session.name.split(" ")[0]}</span>
              </Link>
            ) : (
              <>
                <Link href="/login" className="hidden px-3 py-2 text-sm font-semibold sm:block">{t("nav.signIn")}</Link>
                <Link href="/register" className="btn btn-primary !min-h-10 !px-4 !py-1.5 text-sm">{t("nav.signUp")}</Link>
              </>
            )}
            <button className="grid size-11 place-items-center rounded-full hover:bg-black/5 lg:hidden" aria-label={t("nav.menu")} aria-expanded={open} onClick={() => setOpen(true)}><Menu /></button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 bg-midnight text-paper lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={t("nav.menu")}>
            <div className="flex items-center justify-between px-5 py-4">
              <span className="font-display text-xl">Pregnancy Guide Nepal</span>
              <button aria-label={t("nav.close")} onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full bg-white/10"><X /></button>
            </div>
            <ul className="space-y-1 px-5 pt-4">
              {ITEMS.map(({ href, key, Icon }, i) => (
                <motion.li key={href} initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.04 * i }}>
                  <Link href={href} className="flex items-center gap-4 border-b border-white/10 py-4 font-display text-3xl"><Icon size={26} className="text-coral" aria-hidden />{t(key)}</Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3 px-5">
              {session ? (
                <>
                  <Link href="/account" className="btn btn-primary"><User size={18} />{t("nav.account")}</Link>
                  {staff && <Link href="/admin" className="btn btn-line">{t("nav.admin")}</Link>}
                  <form action={logoutAction}><button className="btn btn-line">{t("nav.signOut")}</button></form>
                </>
              ) : (
                <>
                  <Link href="/register" className="btn btn-primary">{t("nav.signUp")}</Link>
                  <Link href="/login" className="btn btn-line">{t("nav.signIn")}</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function MobileTabs() {
  const { t } = useI18n();
  const pathname = usePathname();
  return (
    <nav aria-label="Primary mobile" className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-bone/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {ITEMS.map(({ href, key, Icon, match }) => {
          const active = match(pathname);
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? "page" : undefined} className={cn("relative flex min-h-16 flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-semibold leading-tight", active ? "text-ink" : "text-slate")}>
                {active && <motion.span layoutId="tab-pill" className="absolute top-0 h-[3px] w-10 rounded-b-full bg-coral" />}
                <Icon size={22} strokeWidth={active ? 2.4 : 1.8} aria-hidden />
                <span className="line-clamp-1 text-center">{t(key.replace("nav.", "tab."))}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function PwaSupport() {
  const { t } = useI18n();
  const [online, setOnline] = useState(true);
  const [back, setBack] = useState(false);
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") navigator.serviceWorker.register("/sw.js").catch(() => {});
    setOnline(navigator.onLine);
    const on = () => { setOnline(true); setBack(true); setTimeout(() => setBack(false), 3000); };
    const off = () => setOnline(false);
    window.addEventListener("online", on); window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);
  if (online && !back) return null;
  return (
    <div role="status" className={cn("fixed inset-x-3 bottom-20 z-50 mx-auto flex max-w-md items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold shadow-lg lg:bottom-4", online ? "bg-ink text-bone" : "bg-butter text-midnight")}>
      {!online && <WifiOff size={16} aria-hidden />}{online ? t("online") : t("offline")}
    </div>
  );
}
