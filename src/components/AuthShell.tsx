import Image from "next/image";
import type { ReactNode } from "react";
import { IMG } from "@/lib/images";

export function AuthShell({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <div className="grid min-h-[calc(100vh-120px)] lg:grid-cols-[5fr_6fr]">
      <aside className="relative hidden overflow-hidden bg-midnight lg:block">
        <Image src={IMG.motherDoor.src} alt={IMG.motherDoor.alt} fill sizes="45vw" className="object-cover opacity-70" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />
        <blockquote className="absolute inset-x-10 bottom-12 text-paper">
          <p className="font-display text-3xl leading-tight italic">“Every mother deserves the right guidance, care and support at every stage of motherhood.”</p>
          <footer className="mt-4 text-sm text-paper/70">Pregnancy Guide Nepal</footer>
        </blockquote>
      </aside>
      <section className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <h1 className="font-display text-4xl leading-tight">{title}</h1>
          {lead && <p className="mt-3 text-slate">{lead}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </section>
    </div>
  );
}
