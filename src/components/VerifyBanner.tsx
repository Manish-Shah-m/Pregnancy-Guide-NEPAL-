"use client";
import { useState, useTransition } from "react";
import { MailWarning } from "lucide-react";
import { resendVerificationAction } from "@/actions/auth";
import { Notice } from "./ui";
import type { State } from "@/actions/util";

export function VerifyBanner() {
  const [s, setS] = useState<State>({});
  const [pending, start] = useTransition();
  return (
    <div className="rounded-xl border border-butter bg-butter/40 px-4 py-3 text-sm">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1"><MailWarning size={18} aria-hidden /> <span className="font-semibold">Please verify your email address.</span>
        <button disabled={pending} className="font-semibold underline" onClick={() => start(async () => setS(await resendVerificationAction()))}>Send the link again</button></p>
      {(s.message || s.error) && <div className="mt-2"><Notice state={s} /></div>}
    </div>
  );
}
