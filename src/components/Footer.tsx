import Link from "next/link";
import { getT } from "@/lib/i18n-server";
import { EMERGENCY_CONTACTS, MENTAL_CONTACTS } from "@/lib/nepal";
import { LogoMark } from "./Logo";

export async function Footer() {
  const { t } = await getT();
  const col = (title: string, links: [string, string][]) => (
    <div>
      <h2 className="eyebrow !text-coral">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-[15px]">
        {links.map(([h, l]) => <li key={h}><Link href={h} className="text-paper/80 hover:text-white hover:underline">{l}</Link></li>)}
      </ul>
    </div>
  );
  return (
    <footer className="no-print mt-24 bg-midnight pb-28 text-paper lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <div className="flex items-center gap-3"><LogoMark size={40} /><span className="font-display text-2xl">Pregnancy Guide Nepal</span></div>
          <p className="mt-5 max-w-sm text-paper/70">{t("foot.disclaimer")}</p>
          <div className="mt-6 rounded-2xl border border-coral/40 bg-coral/10 p-5">
            <h2 className="font-display text-lg text-coral">{t("foot.emergency")}</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              {EMERGENCY_CONTACTS.map((c) => <li key={c.number}><a href={`tel:${c.number}`} className="hover:underline"><b className="num text-white">{c.number}</b> <span className="text-paper/70">{c.label}</span></a></li>)}
            </ul>
            <p className="mt-3 text-xs text-paper/60">Crisis support: {MENTAL_CONTACTS[0].number} (Patan Mental Hospital, 24h).</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {col("Explore", [["/pregnancy", "Week by week"], ["/health/nutrition", "Nutrition"], ["/health/safety", "Warning signs"], ["/baby/vaccination", "Vaccination"], ["/discover/find-care", "Find care near you"]])}
          {col("Resources", [["/discover/articles", "Article library"], ["/baby/breastfeeding", "Breastfeeding"], ["/baby/postpartum", "Postpartum recovery"], ["/discover/community", "Community"], ["/health/wellness", "Private diary"]])}
          {col("About", [["/about", t("foot.about")], ["/privacy", t("foot.privacy")], ["/terms", t("foot.terms")], ["/discover/community/guidelines", t("foot.guidelines")], ["/contact", "Contact"]])}
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-paper/55">
        © {new Date().getFullYear()} Pregnancy Guide Nepal · Educational information only · Built for mothers across Nepal ·{" "}
        <a href="https://madebymanish.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-paper hover:underline">madebyManish</a>
      </div>
    </footer>
  );
}
