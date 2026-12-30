"use client";
import { useActionState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { markDeliveredAction, reopenPregnancyAction } from "@/actions/pregnancy";
import { Field, Notice, Submit } from "./ui";
import { todayKey } from "@/lib/pregnancy";
import type { State } from "@/actions/util";

export function DeliveredForm() {
  const [s, action] = useActionState<State, FormData>(markDeliveredAction, {});
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <Field label="Date of birth" id="birthDate"><input id="birthDate" name="birthDate" type="date" max={todayKey()} required className="field" /></Field>
      <Field label="Baby's name (optional)" id="babyName"><input id="babyName" name="babyName" maxLength={60} className="field" /></Field>
      <div className="sm:col-span-2 space-y-3"><Notice state={s} /><Submit className="btn-ink !bg-ink !text-bone">Switch to postnatal support</Submit></div>
    </form>
  );
}

export function ReopenButton() {
  const [pending, start] = useTransition();
  const router = useRouter();
  return <button disabled={pending} onClick={() => start(async () => { await reopenPregnancyAction(); router.refresh(); })} className="text-sm font-semibold underline">Return to pregnancy view</button>;
}
