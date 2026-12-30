"use server";
import { z } from "zod";
import { redirect } from "next/navigation";
import { User } from "@/lib/models";
import { createSession, destroySession, getSessionLite, hashPassword, verifyPassword } from "@/lib/auth";
import { rateLimit } from "@/lib/ratelimit";
import { randomToken, sha256 } from "@/lib/crypto";
import { emailConfigured, emailShell, sendEmail } from "@/lib/email";
import { APP_URL } from "@/lib/utils";
import { run, safeNext, str, type State } from "./util";

const password = z.string().min(8, "Use at least 8 characters.").max(100).regex(/[A-Za-z]/, "Include at least one letter.").regex(/\d/, "Include at least one number.");

const registerSchema = z.object({
  name: z.string().min(2, "Please enter your name.").max(80),
  email: z.string().email("Enter a valid email address."),
  password,
  persona: z.enum(["expecting", "new_mother", "caregiver"]),
  consent: z.literal("on", { message: "Please accept the privacy notice to continue." }),
});

async function sendVerification(user: { _id: unknown; email: string; name: string }): Promise<string | undefined> {
  const token = randomToken();
  await User.updateOne({ _id: user._id }, { verifyTokenHash: sha256(token), verifyExpires: new Date(Date.now() + 1000 * 60 * 60 * 48) });
  const link = `${APP_URL}/verify-email?token=${token}`;
  await sendEmail(user.email, "Verify your email — Pregnancy Guide Nepal", emailShell(`Namaste ${user.name}`, "Please confirm your email address so we can send you appointment reminders and help you recover your account.", { href: link, label: "Verify my email" }));
  return !emailConfigured && process.env.NODE_ENV !== "production" ? link : undefined;
}

export async function registerAction(_: State, fd: FormData): Promise<State> {
  const next = safeNext(str(fd, "next") || "/my-pregnancy/setup");
  const res = await run(async () => {
    if (!(await rateLimit("register", 8, 3600))) return { ok: false, error: "Too many attempts. Please try again later." };
    const d = registerSchema.parse({ name: str(fd, "name"), email: str(fd, "email").toLowerCase(), password: String(fd.get("password") ?? ""), persona: str(fd, "persona") || "expecting", consent: str(fd, "consent") });
    if (await User.exists({ email: d.email })) return { ok: false, error: "An account with this email already exists. Try signing in." };
    const user = await User.create({ name: d.name, email: d.email, passwordHash: await hashPassword(d.password), persona: d.persona, role: "user" });
    await sendVerification(user);
    await createSession(user);
    return { ok: true };
  });
  if (res.ok) redirect(next);
  return res;
}

export async function loginAction(_: State, fd: FormData): Promise<State> {
  const next = safeNext(str(fd, "next") || "/my-pregnancy");
  const res = await run(async () => {
    const email = str(fd, "email").toLowerCase();
    const pw = String(fd.get("password") ?? "");
    if (!email || !pw) return { ok: false, error: "Enter your email and password." };
    if (!(await rateLimit("login-ip", 20, 900)) || !(await rateLimit("login-email", 8, 900, email))) return { ok: false, error: "Too many sign-in attempts. Please wait 15 minutes and try again." };
    const user = await User.findOne({ email }).select("+passwordHash");
    // Constant-ish time: always compare against some hash
    const ok = await verifyPassword(pw, user?.passwordHash ?? "$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinv");
    if (!user || !ok) return { ok: false, error: "That email and password do not match." };
    if (user.status !== "active") return { ok: false, error: "This account has been suspended. Please contact support." };
    await User.updateOne({ _id: user._id }, { lastActiveAt: new Date() });
    await createSession(user);
    return { ok: true };
  });
  if (res.ok) redirect(next);
  return res;
}

export async function logoutAction() {
  await destroySession();
  redirect("/");
}

export async function forgotPasswordAction(_: State, fd: FormData): Promise<State> {
  return run(async () => {
    const email = z.string().email("Enter a valid email address.").parse(str(fd, "email").toLowerCase());
    if (!(await rateLimit("forgot", 5, 3600)) ) return { ok: false, error: "Too many requests. Please try again later." };
    const user = await User.findOne({ email });
    let devLink: string | undefined;
    if (user && user.status === "active") {
      const token = randomToken();
      await User.updateOne({ _id: user._id }, { resetTokenHash: sha256(token), resetExpires: new Date(Date.now() + 1000 * 60 * 60) });
      const link = `${APP_URL}/reset-password?token=${token}`;
      await sendEmail(email, "Reset your password — Pregnancy Guide Nepal", emailShell("Reset your password", "We received a request to reset your password. This link works for one hour. If you did not ask for this, you can ignore this email.", { href: link, label: "Choose a new password" }));
      if (!emailConfigured && process.env.NODE_ENV !== "production") devLink = link;
    }
    // Same response whether or not the account exists
    return { ok: true, message: "If an account exists for that email, we have sent a reset link.", devLink };
  });
}

export async function resetPasswordAction(_: State, fd: FormData): Promise<State> {
  const res = await run(async () => {
    const token = str(fd, "token");
    const pw = password.parse(String(fd.get("password") ?? ""));
    if (pw !== String(fd.get("confirm") ?? "")) return { ok: false, error: "The two passwords do not match." };
    if (!(await rateLimit("reset", 10, 3600))) return { ok: false, error: "Too many attempts. Please try again later." };
    const user = await User.findOne({ resetTokenHash: sha256(token), resetExpires: { $gt: new Date() } }).select("+resetTokenHash +resetExpires");
    if (!token || !user) return { ok: false, error: "This reset link is invalid or has expired. Please request a new one." };
    await User.updateOne({ _id: user._id }, { passwordHash: await hashPassword(pw), $unset: { resetTokenHash: 1, resetExpires: 1 } });
    return { ok: true };
  });
  if (res.ok) redirect("/login?reset=1");
  return res;
}

export async function resendVerificationAction(): Promise<State> {
  return run(async () => {
    const s = await getSessionLite();
    if (!s) return { ok: false, error: "Please sign in first." };
    if (!(await rateLimit("resend-verify", 3, 3600, s.uid))) return { ok: false, error: "Please wait before requesting another email." };
    const user = await User.findById(s.uid);
    if (!user) return { ok: false, error: "Account not found." };
    if (user.emailVerifiedAt) return { ok: true, message: "Your email is already verified." };
    const devLink = await sendVerification(user);
    return { ok: true, message: emailConfigured ? "Verification email sent." : "Email delivery is not configured on this server.", devLink };
  });
}
