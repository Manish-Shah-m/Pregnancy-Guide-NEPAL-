"use client";
import { useActionState, useState } from "react";
import { changePasswordAction, deleteAccountAction, updateProfileAction } from "@/actions/account";
import { PROVINCES } from "@/lib/nepal";
import { Field, Notice, Submit } from "./ui";
import type { State } from "@/actions/util";

type U = { name: string; email: string; persona: string; language: string; province?: string; district?: string; emailReminders: boolean };

export function ProfileForm({ u }: { u: U }) {
  const [s, action] = useActionState<State, FormData>(updateProfileAction, {});
  const [province, setProvince] = useState(u.province ?? "");
  return (
    <form action={action} className="grid gap-5 sm:grid-cols-2">
      <Field label="Name" id="name"><input id="name" name="name" defaultValue={u.name} required className="field" /></Field>
      <Field label="Email" id="email" hint="Contact support to change your email."><input id="email" value={u.email} readOnly className="field bg-paper" /></Field>
      <Field label="I am" id="persona"><select id="persona" name="persona" defaultValue={u.persona} className="field"><option value="expecting">Expecting a baby</option><option value="new_mother">A new mother</option><option value="caregiver">Family member / caregiver</option></select></Field>
      <Field label="Language" id="language"><select id="language" name="language" defaultValue={u.language} className="field"><option value="en">English</option><option value="ne">नेपाली</option></select></Field>
      <Field label="Province" id="province"><select id="province" name="province" value={province} onChange={(e) => setProvince(e.target.value)} className="field"><option value="">Not set</option>{Object.keys(PROVINCES).map((p) => <option key={p}>{p}</option>)}</select></Field>
      <Field label="District" id="district"><select id="district" name="district" key={province} defaultValue={u.district ?? ""} className="field"><option value="">Not set</option>{(PROVINCES[province]?.districts ?? []).map((d) => <option key={d}>{d}</option>)}</select></Field>
      <label className="flex items-center gap-3 text-sm font-semibold sm:col-span-2"><input type="checkbox" name="emailReminders" defaultChecked={u.emailReminders} className="size-5 accent-[#6a5aa6]" />Allow appointment reminder emails</label>
      <div className="space-y-3 sm:col-span-2"><Notice state={s} /><Submit>Save profile</Submit></div>
    </form>
  );
}

export function PasswordForm() {
  const [s, action] = useActionState<State, FormData>(changePasswordAction, {});
  return (
    <form action={action} className="grid max-w-md gap-4">
      <Field label="Current password" id="current"><input id="current" name="current" type="password" autoComplete="current-password" required className="field" /></Field>
      <Field label="New password" id="next" hint="At least 8 characters, with a letter and a number."><input id="next" name="next" type="password" autoComplete="new-password" required className="field" /></Field>
      <Notice state={s} /><Submit className="btn-ink !bg-ink !text-bone">Change password</Submit>
    </form>
  );
}

export function DeleteForm() {
  const [s, action] = useActionState<State, FormData>(deleteAccountAction, {});
  return (
    <form action={action} className="grid max-w-md gap-4">
      <Field label="Your password" id="dpw"><input id="dpw" name="password" type="password" autoComplete="current-password" required className="field" /></Field>
      <Field label="Type DELETE to confirm" id="dc"><input id="dc" name="confirm" required className="field" autoComplete="off" /></Field>
      <Notice state={s} /><Submit className="!bg-alert !text-white">Permanently delete my account</Submit>
    </form>
  );
}
