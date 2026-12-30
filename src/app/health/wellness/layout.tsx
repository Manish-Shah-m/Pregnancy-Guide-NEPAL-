import type { ReactNode } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { WellnessTabs } from "@/components/WellnessTabs";

export const metadata = { title: "My diary", robots: { index: false, follow: false } };

export default async function Layout({ children }: { children: ReactNode }) {
  await requireUser("/health/wellness");
  return (
    <div className="area-diary min-h-screen bg-[#efe6d8]">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="hand text-2xl text-rose-deep">Mental wellness</p><h1 className="font-display text-5xl italic leading-tight text-[#2a2150] sm:text-6xl">My diary</h1></div>
          <p className="flex items-center gap-2 text-sm font-semibold text-[#5f4488]"><Lock size={14} aria-hidden />Private &amp; encrypted · <Link href="/privacy#diary" className="underline">how it&apos;s protected</Link></p>
        </div>
        <WellnessTabs />
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}
