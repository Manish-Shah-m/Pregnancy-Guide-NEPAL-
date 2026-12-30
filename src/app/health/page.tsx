import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IMG } from "@/lib/images";

export const metadata: Metadata = { title: "Health & wellness", description: "Nutrition, warning signs, antenatal appointments and maternal mental wellness for mothers in Nepal." };

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="eyebrow">Health &amp; wellness</p>
      <h1 className="mt-3 max-w-4xl font-display text-5xl leading-[1.05] sm:text-7xl">Look after the body that is looking after your baby.</h1>
      <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
        <Link href="/health/nutrition" className="group relative isolate overflow-hidden rounded-3xl bg-midnight p-8 text-paper lg:col-span-7 lg:row-span-2 lg:min-h-[520px]">
          <Image src={IMG.thali2.src} alt="" fill sizes="(min-width:1024px) 58vw, 95vw" className="-z-10 object-cover opacity-55 transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/50 to-transparent" />
          <div className="flex h-full min-h-[320px] flex-col justify-end"><p className="eyebrow !text-sky">Nutrition</p><h2 className="mt-2 font-display text-4xl sm:text-5xl">Eat well with food you know</h2><p className="mt-3 max-w-md text-paper/80">Trimester guidance, Nepali meal ideas and a daily planner you can tick off.</p><ArrowUpRight className="mt-4 text-sky transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden /></div>
        </Link>
        <Link href="/health/safety" className="group rounded-3xl bg-coral p-8 text-midnight lg:col-span-5"><p className="text-xs font-bold uppercase tracking-[.16em]">Safety</p><h2 className="mt-2 font-display text-3xl">Warning signs &amp; emergency help</h2><p className="mt-2 max-w-sm">Ten signs that mean you should not wait. Ambulance <b>102</b>.</p><ArrowUpRight className="mt-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden /></Link>
        <Link href="/health/appointments" className="group rounded-3xl bg-[#dde6f5] p-8 lg:col-span-5"><p className="eyebrow">Antenatal care</p><h2 className="mt-2 font-display text-3xl">Appointments &amp; reminders</h2><p className="mt-2 max-w-sm text-ink-2">Calendar, reminders and email notifications for check-ups, scans and tests.</p><ArrowUpRight className="mt-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden /></Link>
      </div>
      <Link href="/health/wellness" className="group paper paper-margin mt-5 block rounded-3xl p-8 pl-12 sm:p-10 sm:pl-14">
        <p className="eyebrow !text-[#5f4488]">Mental wellness</p>
        <h2 className="mt-2 font-display text-4xl">Your private diary</h2>
        <p className="diary-text mt-2 max-w-2xl">A quiet place to write, notice how you feel and look back…</p>
        <span className="mt-3 inline-flex items-center gap-1 font-semibold underline">Open diary <ArrowUpRight size={16} aria-hidden /></span>
      </Link>
    </div>
  );
}
