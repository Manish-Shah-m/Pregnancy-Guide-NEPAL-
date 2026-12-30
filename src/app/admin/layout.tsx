import type { ReactNode } from "react";
import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { AdminNav } from "@/components/AdminNav";

export const metadata = { title: { default: "Admin", template: "%s · Admin" }, robots: { index: false, follow: false } };

export default async function Layout({ children }: { children: ReactNode }) {
  const u = await requireRole(["admin", "editor"], "/admin");
  const admin = u.role === "admin";
  return (
    <div className="bg-[#f0f2f7] lg:grid lg:grid-cols-[220px_1fr]">
      <aside className="bg-midnight text-paper lg:min-h-[calc(100vh-7rem)]">
        <div className="px-5 pb-2 pt-5"><p className="eyebrow !text-coral">Console</p><p className="font-display text-xl">{admin ? "Administrator" : "Editor"}</p></div>
        <AdminNav admin={admin} />
        <p className="hidden px-5 py-4 text-xs text-paper/50 lg:block">Journal entries, mood notes and pregnancy details are encrypted and never shown here. <Link href="/privacy#diary" className="underline">Policy</Link></p>
      </aside>
      <div className="min-w-0 p-4 sm:p-8">{children}</div>
    </div>
  );
}
