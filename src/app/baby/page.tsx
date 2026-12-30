import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IMG } from "@/lib/images";

export const metadata: Metadata = { title: "Baby care in Nepal — breastfeeding, newborn care, vaccination", description: "Practical guides to breastfeeding, newborn hygiene, Nepal's immunisation schedule, infant development and postpartum recovery.", alternates: { canonical: "/baby" } };

const TOPICS = [
  ["Breastfeeding", "Colostrum, latch, positions, storage and help when it hurts.", "/baby/breastfeeding", IMG.feeding],
  ["Newborn care", "Bathing, cord care, safe sleep, nappies and danger signs.", "/baby/newborn-care", IMG.newbornSleep],
  ["Vaccination", "Nepal's national schedule and your own tracker.", "/baby/vaccination", IMG.vaccine],
  ["Development", "Milestones from newborn to twelve months.", "/baby/development", IMG.motherDoor],
  ["Postpartum recovery", "Healing, food, rest, feelings and check-ups.", "/baby/postpartum", IMG.feeding2],
] as const;

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="eyebrow">Baby care</p>
      <h1 className="mt-3 max-w-4xl font-display text-5xl leading-[1.05] sm:text-7xl">The first year, one gentle step at a time.</h1>
      <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
        {TOPICS.map(([h, p, href, img], i) => (
          <Link key={h} href={href} className={`group ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
            <div className={`relative overflow-hidden rounded-3xl bg-sand ${i < 2 ? "aspect-[16/10]" : "aspect-[4/3]"}`}><Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 40vw, 95vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
            <h2 className="mt-4 flex items-center justify-between font-display text-3xl">{h}<ArrowUpRight className="text-[var(--accent)] transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden /></h2>
            <p className="mt-1 text-ink-2">{p}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
