"use client";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { State } from "@/actions/util";

export function Submit({ children, className, pendingText }: { children: ReactNode; className?: string; pendingText?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={cn("btn btn-primary", className)}>
      {pending && <Loader2 size={18} className="animate-spin" aria-hidden />}
      {pending ? pendingText ?? "Please wait…" : children}
    </button>
  );
}

export function Field({ label, id, hint, error, children }: { label: string; id: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label className="lbl" htmlFor={id}>{label}</label>
      {children}
      {hint && <p className="hint mt-1" id={`${id}-hint`}>{hint}</p>}
      {error && <p className="err mt-1" role="alert">{error}</p>}
    </div>
  );
}

export function Notice({ state }: { state: State }) {
  if (state.error) return <p role="alert" className="rounded-lg border border-alert/30 bg-rose-soft px-4 py-3 text-sm font-semibold text-alert">{state.error}</p>;
  if (state.message) return (
    <div role="status" className="rounded-lg border border-lavender-deep/20 bg-lavender-soft px-4 py-3 text-sm font-semibold text-ink">
      {state.message}
      {state.devLink && <p className="mt-2 break-all font-normal">Development link (email is not configured): <a className="underline" href={state.devLink}>{state.devLink}</a></p>}
    </div>
  );
  return null;
}

export function Disclaimer({ children, tone = "paper" }: { children?: ReactNode; tone?: "paper" | "dark" }) {
  return (
    <p className={cn("rounded-xl px-4 py-3 text-sm", tone === "dark" ? "bg-white/10 text-paper/80" : "bg-sand/50 text-ink-2")}>
      {children ?? "This is educational information, not medical advice. Please confirm anything about your health with a qualified health professional."}
    </p>
  );
}
