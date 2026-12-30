import type { Metadata } from "next";
import { EMERGENCY_CONTACTS, MENTAL_CONTACTS } from "@/lib/nepal";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="eyebrow">Contact</p><h1 className="mt-2 font-display text-5xl">Get in touch</h1>
      <div className="prose-read mt-8">
        <p>{email ? <>For feedback, corrections or privacy requests, email <a href={`mailto:${email}`}>{email}</a>.</> : "For feedback, corrections or privacy requests, use the contact email configured by the site owner (NEXT_PUBLIC_CONTACT_EMAIL)."} We cannot answer individual medical questions.</p>
        <h2>Need help right now?</h2>
        <ul>{[...EMERGENCY_CONTACTS, ...MENTAL_CONTACTS].map((c) => <li key={c.number}><a href={`tel:${c.number}`}><strong>{c.number}</strong></a> — {c.label}</li>)}</ul>
      </div>
    </div>
  );
}
