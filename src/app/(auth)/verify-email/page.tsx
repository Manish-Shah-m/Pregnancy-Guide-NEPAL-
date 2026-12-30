import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { connectDB, dbConfigured } from "@/lib/db";
import { User } from "@/lib/models";
import { sha256 } from "@/lib/crypto";

export const metadata: Metadata = { title: "Verify email", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  let ok = false;
  if (token && dbConfigured) {
    try {
      await connectDB();
      const r = await User.updateOne({ verifyTokenHash: sha256(token), verifyExpires: { $gt: new Date() } }, { emailVerifiedAt: new Date(), $unset: { verifyTokenHash: 1, verifyExpires: 1 } });
      ok = r.modifiedCount > 0;
    } catch { ok = false; }
  }
  return (
    <AuthShell title={ok ? "Email verified" : "Link not valid"}>
      <div className="flex items-start gap-3">
        {ok ? <CheckCircle2 className="mt-1 text-lavender-deep" /> : <XCircle className="mt-1 text-alert" />}
        <p>{ok ? "Thank you. Your email address is confirmed." : "This verification link is invalid or has expired. Sign in and request a new link from your account page."}</p>
      </div>
      <Link href={ok ? "/my-pregnancy" : "/login"} className="btn btn-ink mt-8">{ok ? "Go to my pregnancy" : "Sign in"}</Link>
    </AuthShell>
  );
}
