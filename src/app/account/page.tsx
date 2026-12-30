import type { Metadata } from "next";
import { Download } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { logoutAction } from "@/actions/auth";
import { ProfileForm, PasswordForm, DeleteForm } from "@/components/AccountForms";
import { VerifyBanner } from "@/components/VerifyBanner";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

export default async function Page() {
  const u = await requireUser("/account");
  return (
    <div className="area-discover mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Account</p><h1 className="mt-2 font-display text-5xl">{u.name}</h1><p className="text-slate">{u.email} · {u.role === "user" ? "Member" : u.role}</p></div>
        <form action={logoutAction}><button className="btn btn-line">Sign out</button></form></div>
      {!u.emailVerifiedAt && <div className="mt-6"><VerifyBanner /></div>}
      <section className="mt-12" aria-labelledby="p"><h2 id="p" className="font-display text-3xl">Profile</h2><div className="mt-6"><ProfileForm u={u} /></div></section>
      <section className="mt-14" aria-labelledby="pw"><h2 id="pw" className="font-display text-3xl">Password</h2><div className="mt-6"><PasswordForm /></div></section>
      <section className="mt-14 rounded-3xl bg-paper p-8" aria-labelledby="data"><h2 id="data" className="font-display text-3xl">Your data</h2>
        <p className="mt-2 max-w-xl text-ink-2">Download a copy of everything stored about you: profile, pregnancy details, appointments, diary pages, mood check-ins, saved articles and more, in a machine-readable JSON file.</p>
        <a href="/api/account/export" className="btn btn-ink mt-4"><Download size={18} aria-hidden />Download my data</a></section>
      <section className="mt-14 rounded-3xl border-2 border-alert/30 p-8" aria-labelledby="del"><h2 id="del" className="font-display text-3xl text-alert">Delete account</h2>
        <p className="mb-6 mt-2 max-w-xl text-ink-2">This permanently deletes your account, pregnancy details, appointments, diary, moods, bookmarks and community posts. It cannot be undone.</p><DeleteForm /></section>
    </div>
  );
}
