import type { Metadata } from "next";
import { GUIDELINES } from "@/data/community";

export const metadata: Metadata = { title: "Community guidelines", description: "How we keep the Pregnancy Guide Nepal community kind, private and safe." };

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="eyebrow">Community</p><h1 className="mt-2 font-display text-5xl">Community guidelines</h1>
      <ol className="mt-10 space-y-5">{GUIDELINES.map((g, i) => <li key={g} className="flex gap-4"><span className="font-display text-3xl text-lavender-deep num">{i + 1}</span><p className="prose-read !text-lg">{g}</p></li>)}</ol>
      <p className="mt-10 rounded-xl bg-sand/50 p-4 text-sm">Moderators can hide content and suspend accounts that break these guidelines. Reports are reviewed by our team. Your posts show only your first name.</p>
    </div>
  );
}
