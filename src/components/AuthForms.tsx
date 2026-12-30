"use client";
import Link from "next/link";
import { useActionState } from "react";
import { forgotPasswordAction, loginAction, registerAction, resetPasswordAction } from "@/actions/auth";
import { Field, Notice, Submit } from "./ui";
import type { State } from "@/actions/util";

const init: State = {};

export function LoginForm({ next, notice }: { next?: string; notice?: string }) {
  const [s, action] = useActionState(loginAction, init);
  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="next" value={next ?? ""} />
      {notice && <p role="status" className="rounded-lg bg-lavender-soft px-4 py-3 text-sm font-semibold">{notice}</p>}
      <Field label="Email" id="email"><input id="email" name="email" type="email" autoComplete="email" required className="field" /></Field>
      <Field label="Password" id="password"><input id="password" name="password" type="password" autoComplete="current-password" required className="field" /></Field>
      <Notice state={s} />
      <Submit className="w-full" pendingText="Signing in…">Sign in</Submit>
      <div className="flex justify-between text-sm"><Link className="font-semibold underline" href="/forgot-password">Forgot password?</Link><Link className="font-semibold underline" href="/register">Create an account</Link></div>
    </form>
  );
}

export function RegisterForm({ next }: { next?: string }) {
  const [s, action] = useActionState(registerAction, init);
  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="next" value={next ?? ""} />
      <fieldset>
        <legend className="lbl">I am…</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {[["expecting", "Expecting a baby"], ["new_mother", "A new mother"], ["caregiver", "Family member / caregiver"]].map(([v, l], i) => (
            <label key={v} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border-[1.5px] border-ink/20 bg-white px-3 py-2 text-sm font-semibold has-[:checked]:border-lavender-deep has-[:checked]:bg-lavender-soft">
              <input type="radio" name="persona" value={v} defaultChecked={i === 0} className="accent-[#6a5aa6]" />{l}
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Your name" id="name"><input id="name" name="name" autoComplete="name" required className="field" /></Field>
      <Field label="Email" id="email" hint="Used to sign in, verify your account and (if you choose) send appointment reminders."><input id="email" name="email" type="email" autoComplete="email" required className="field" /></Field>
      <Field label="Password" id="password" hint="At least 8 characters with a letter and a number."><input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} className="field" /></Field>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="consent" className="mt-1 size-5 accent-[#6a5aa6]" required />
        <span>I have read the <Link href="/privacy" className="font-semibold underline">privacy notice</Link>. I understand this site gives educational information and does not replace a health professional.</span>
      </label>
      <Notice state={s} />
      <Submit className="w-full" pendingText="Creating account…">Create my account</Submit>
      <p className="text-center text-sm">Already have an account? <Link className="font-semibold underline" href="/login">Sign in</Link></p>
    </form>
  );
}

export function ForgotForm() {
  const [s, action] = useActionState(forgotPasswordAction, init);
  return (
    <form action={action} className="space-y-5" noValidate>
      <Field label="Email" id="email"><input id="email" name="email" type="email" autoComplete="email" required className="field" /></Field>
      <Notice state={s} />
      <Submit className="w-full">Send reset link</Submit>
      <p className="text-center text-sm"><Link className="font-semibold underline" href="/login">Back to sign in</Link></p>
    </form>
  );
}

export function ResetForm({ token }: { token: string }) {
  const [s, action] = useActionState(resetPasswordAction, init);
  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="token" value={token} />
      <Field label="New password" id="password" hint="At least 8 characters with a letter and a number."><input id="password" name="password" type="password" autoComplete="new-password" required className="field" /></Field>
      <Field label="Confirm new password" id="confirm"><input id="confirm" name="confirm" type="password" autoComplete="new-password" required className="field" /></Field>
      <Notice state={s} />
      <Submit className="w-full">Set new password</Submit>
    </form>
  );
}
