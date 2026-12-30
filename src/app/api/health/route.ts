import { dbConfigured } from "@/lib/db";

export const dynamic = "force-dynamic";

// Liveness probe. Deliberately does not require the database so that a
// misconfigured MONGODB_URI never takes the whole site offline.
export async function GET() {
  return Response.json({ ok: true, app: "pregnancy-guide-nepal", database: dbConfigured ? "configured" : "not-configured" });
}
