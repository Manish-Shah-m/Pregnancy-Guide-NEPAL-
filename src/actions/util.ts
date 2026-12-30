import "server-only";
import { ZodError } from "zod";
import { DbNotConfiguredError, connectDB } from "@/lib/db";

export type State = { ok?: boolean; error?: string; message?: string; devLink?: string; id?: string; saved?: boolean };

export const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
export const list = (f: FormData, k: string) => f.getAll(k).map(String).filter(Boolean);

export function errorState(e: unknown): State {
  if (e instanceof ZodError) return { ok: false, error: e.issues[0]?.message ?? "Please check the form." };
  if (e instanceof DbNotConfiguredError) return { ok: false, error: "The database is not configured yet. Set MONGODB_URI to enable this feature." };
  if (e instanceof Error && /sign in|permission/i.test(e.message)) return { ok: false, error: e.message };
  console.error(e);
  return { ok: false, error: "Something went wrong. Please try again." };
}

/** Runs an action body with db connection and uniform error handling. */
export async function run(fn: () => Promise<State | void>): Promise<State> {
  try {
    await connectDB();
    return (await fn()) ?? { ok: true };
  } catch (e) {
    // redirect() throws a special error that must be re-thrown
    if (e && typeof e === "object" && "digest" in e && String((e as { digest: string }).digest).startsWith("NEXT_REDIRECT")) throw e;
    return errorState(e);
  }
}

export const safeNext = (n: string) => (n.startsWith("/") && !n.startsWith("//") ? n : "/my-pregnancy");
