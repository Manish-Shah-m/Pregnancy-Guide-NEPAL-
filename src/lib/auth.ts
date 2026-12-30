import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import bcrypt from "bcryptjs";
import { connectDB, dbConfigured } from "./db";
import { User } from "./models";
import { ser } from "./utils";

export const SESSION_COOKIE = "pgn_session";
const MAX_AGE = 60 * 60 * 24 * 30;

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s) {
    if (process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET is not set");
    return new TextEncoder().encode("dev-only-secret-change-me-dev-only-secret");
  }
  return new TextEncoder().encode(s);
}

export type Role = "user" | "editor" | "admin";
export type SessionLite = { uid: string; role: Role; name: string };
export type SessionUser = {
  _id: string; email: string; name: string; role: Role; persona: "expecting" | "new_mother" | "caregiver";
  status: string; emailVerifiedAt?: string; language: "en" | "ne"; province?: string; district?: string; emailReminders: boolean; createdAt: string;
};

export const hashPassword = (pw: string) => bcrypt.hash(pw, 12);
export const verifyPassword = (pw: string, hash: string) => bcrypt.compare(pw, hash);

export async function createSession(user: { _id: unknown; role: string; name: string }) {
  const token = await new SignJWT({ uid: String(user._id), role: user.role, name: user.name })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/** Cheap check (JWT only, no database) — used for header state. */
export const getSessionLite = cache(async (): Promise<SessionLite | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return { uid: String(payload.uid), role: payload.role as Role, name: String(payload.name ?? "") };
  } catch {
    return null;
  }
});

/** Authoritative check — loads the user and enforces account status. */
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  const lite = await getSessionLite();
  if (!lite || !dbConfigured) return null;
  try {
    await connectDB();
    const u = await User.findById(lite.uid).lean();
    if (!u || u.status !== "active") return null;
    // Keep "active users" analytics fresh without writing on every request.
    if (!u.lastActiveAt || Date.now() - new Date(u.lastActiveAt).getTime() > 6 * 3600_000) void User.updateOne({ _id: u._id }, { lastActiveAt: new Date() }).catch(() => undefined);
    return ser(u) as SessionUser;
  } catch {
    return null;
  }
});

export async function requireUser(next = "/my-pregnancy"): Promise<SessionUser> {
  const u = await getSessionUser();
  if (!u) redirect(`/login?next=${encodeURIComponent(next)}`);
  return u;
}

export async function requireRole(roles: Role[], next = "/admin"): Promise<SessionUser> {
  const u = await requireUser(next);
  if (!roles.includes(u.role)) redirect("/?denied=1");
  return u;
}

/** For server actions: throws a plain Error instead of redirecting. */
export async function actionUser(roles?: Role[]): Promise<SessionUser> {
  const u = await getSessionUser();
  if (!u) throw new Error("Please sign in to continue.");
  if (roles && !roles.includes(u.role)) throw new Error("You do not have permission to do that.");
  return u;
}
