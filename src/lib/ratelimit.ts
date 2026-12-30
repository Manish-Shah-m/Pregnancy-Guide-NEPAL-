import "server-only";
import { headers } from "next/headers";
import { connectDB, dbConfigured } from "./db";
import { RateLimit } from "./models";

export async function clientIp() {
  const h = await headers();
  return (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "unknown").trim();
}

/**
 * Fixed-window rate limit stored in MongoDB (works across serverless instances).
 * Returns true when the request is allowed.
 */
export async function rateLimit(bucket: string, limit: number, windowSec: number, id?: string): Promise<boolean> {
  if (!dbConfigured) return true;
  try {
    await connectDB();
    const who = id ?? (await clientIp());
    const win = Math.floor(Date.now() / (windowSec * 1000));
    const key = `${bucket}:${who}:${win}`;
    const doc = await RateLimit.findOneAndUpdate(
      { key },
      { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((win + 1) * windowSec * 1000 + 60_000) } },
      { upsert: true, returnDocument: "after" },
    ).lean();
    return (doc?.count ?? 1) <= limit;
  } catch {
    return true; // fail open: never lock mothers out because of a limiter fault
  }
}
