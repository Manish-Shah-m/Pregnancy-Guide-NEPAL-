import Image from "next/image";
import type { ReactNode } from "react";
import type { Block } from "@/data/baby";
import { slugify } from "@/lib/utils";

const Points = ({ items, dot = "bg-[var(--accent)]" }: { items?: string[]; dot?: string }) => items ? <ul className="mt-3 space-y-1.5">{items.map((p) => <li key={p} className="flex gap-2"><span className={`mt-2.5 size-1.5 shrink-0 rounded-full ${dot}`} />{p}</li>)}</ul> : null;

/** Sticky chapter index + long reading column (breastfeeding). */
export function IndexedGuide({ blocks, aside }: { blocks: Block[]; aside?: ReactNode }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[260px_1fr]">
      <nav aria-label="Chapters" className="no-print lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">In this guide</p>
        <ol className="mt-3 space-y-1 border-l-2 border-ink/10">{blocks.map((b, i) => <li key={b.title}><a href={`#${slugify(b.title)}`} className="-ml-0.5 block border-l-2 border-transparent py-1.5 pl-4 text-sm font-semibold text-ink-2 hover:border-[var(--accent)] hover:text-ink"><span className="num mr-2 text-slate">{String(i + 1).padStart(2, "0")}</span>{b.title}</a></li>)}</ol>
      </nav>
      <div className="space-y-14">
        {aside}
        {blocks.map((b, i) => (
          <section key={b.title} id={slugify(b.title)} className="scroll-mt-28">
            <p className="font-display text-6xl text-[var(--soft)] num [-webkit-text-stroke:1px_var(--accent)]">{String(i + 1).padStart(2, "0")}</p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl">{b.title}</h2>
            <p className="prose-read mt-3 max-w-2xl">{b.body}</p>
            <div className="max-w-2xl"><Points items={b.points} /></div>
          </section>
        ))}
      </div>
    </div>
  );
}

/** Two-column grid of care topics (newborn care). */
export function GridGuide({ blocks }: { blocks: Block[] }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-px overflow-hidden px-4 py-14 sm:px-6 md:grid-cols-2">
      {blocks.map((b, i) => (
        <section key={b.title} className={`border-t-2 border-ink p-6 sm:p-8 ${i % 2 ? "md:border-l md:border-l-ink/10" : ""}`} id={slugify(b.title)}>
          <h2 className="font-display text-2xl sm:text-3xl">{b.title}</h2>
          <p className="mt-3 text-ink-2">{b.body}</p>
          <Points items={b.points} />
        </section>
      ))}
    </div>
  );
}

/** Vertical recovery timeline (postpartum). */
export function TimelineGuide({ blocks }: { blocks: Block[] }) {
  return (
    <ol className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      {blocks.map((b, i) => (
        <li key={b.title} className="relative border-l-2 border-[var(--accent)]/40 pb-12 pl-8 last:pb-0">
          <span className="absolute -left-[13px] top-0 grid size-6 place-items-center rounded-full bg-[var(--accent)] text-xs font-bold text-white num">{i + 1}</span>
          <h2 className="font-display text-3xl">{b.title}</h2>
          <p className="prose-read mt-2">{b.body}</p>
          <Points items={b.points} />
        </li>
      ))}
    </ol>
  );
}

export function PageHero({ eyebrow, title, lead, img, credit }: { eyebrow: string; title: string; lead: string; img: { src: string; alt: string }; credit?: string }) {
  return (
    <section className="bg-[var(--surface)]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
        <div><p className="eyebrow">{eyebrow}</p><h1 className="mt-3 font-display text-5xl leading-[1.05] sm:text-6xl">{title}</h1><p className="mt-5 max-w-xl text-lg text-ink-2">{lead}</p></div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand"><Image src={img.src} alt={img.alt} fill priority sizes="(min-width:1024px) 45vw, 95vw" className="object-cover" /></div>
      </div>
    </section>
  );
}

export function LatchDiagram() {
  return (
    <figure className="rounded-3xl bg-[var(--soft)] p-6">
      <svg viewBox="0 0 420 240" className="w-full" role="img" aria-label="Diagram of a good latch: baby's mouth wide open covering the nipple and most of the areola below, chin touching the breast, lips turned outwards">
        <circle cx="130" cy="120" r="100" fill="#f3dcdb" /><circle cx="130" cy="120" r="48" fill="#cf8f93" /><circle cx="130" cy="120" r="15" fill="#a8545d" />
        <path d="M205 120c18-46 80-60 150-34 28 10 38 40 10 64-40 34-120 38-160-30Z" fill="#fbdcd2" stroke="#16224a" strokeWidth="2" />
        <path d="M205 118c14 6 24 18 26 30" fill="none" stroke="#16224a" strokeWidth="2" /><ellipse cx="238" cy="122" rx="22" ry="12" fill="#a8545d" stroke="#16224a" strokeWidth="2" />
        <circle cx="300" cy="104" r="5" fill="#16224a" />
        <g fontSize="11" fill="#16224a" fontWeight="600"><text x="20" y="22">Wide-open mouth</text><path d="M110 28l110 78" stroke="#16224a" strokeDasharray="3 3" /><text x="20" y="232">More areola visible above than below</text><text x="250" y="22">Lips turned outwards</text><path d="M296 28l-48 80" stroke="#16224a" strokeDasharray="3 3" /><text x="270" y="210">Chin touches breast</text></g>
      </svg>
      <figcaption className="mt-2 text-sm text-ink-2">Simplified illustration. A health worker can watch a feed and help you adjust.</figcaption>
    </figure>
  );
}
