"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const TABS = [["/health/wellness", "Today", true], ["/health/wellness/pages", "My pages", false], ["/health/wellness/reflect", "Reflect", false], ["/health/wellness/care", "Care & calm", false]] as const;

export function WellnessTabs() {
  const p = usePathname();
  return (
    <nav aria-label="Diary sections" className="scrollx mt-6 flex gap-1 border-b-2 border-[#5f4488]/25">
      {TABS.map(([href, label, exact]) => { const on = exact ? p === href : p.startsWith(href);
        return <Link key={href} href={href} aria-current={on ? "page" : undefined} className={cn("hand -mb-0.5 shrink-0 rounded-t-2xl px-5 py-2 text-2xl", on ? "border-2 border-b-0 border-[#5f4488]/25 bg-[#f8f1e5] text-[#2a2150]" : "text-[#5f4488] hover:bg-white/40")}>{label}</Link>; })}
    </nav>
  );
}
