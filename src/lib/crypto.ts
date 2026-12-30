import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

/**
 * Field-level encryption (AES-256-GCM) for journal and mood notes.
 * Even someone with read access to the database (including administrators)
 * only sees ciphertext — journal text is never exposed through admin tools.
 */
function key() {
  const secret = process.env.JOURNAL_ENCRYPTION_KEY || process.env.AUTH_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") throw new Error("JOURNAL_ENCRYPTION_KEY or AUTH_SECRET must be set");
    return createHash("sha256").update("dev-only-key").digest();
  }
  return createHash("sha256").update(secret).digest();
}

export function encrypt(plain: string | undefined | null): string {
  if (!plain) return "";
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key(), iv);
  const ct = Buffer.concat([c.update(plain, "utf8"), c.final()]);
  return ["v1", iv.toString("base64"), c.getAuthTag().toString("base64"), ct.toString("base64")].join(":");
}

export function decrypt(payload: string | undefined | null): string {
  if (!payload) return "";
  const [v, iv, tag, ct] = payload.split(":");
  if (v !== "v1" || !iv || !tag || !ct) return "";
  try {
    const d = createDecipheriv("aes-256-gcm", key(), Buffer.from(iv, "base64"));
    d.setAuthTag(Buffer.from(tag, "base64"));
    return Buffer.concat([d.update(Buffer.from(ct, "base64")), d.final()]).toString("utf8");
  } catch {
    return "";
  }
}

export const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");
export const randomToken = () => randomBytes(32).toString("hex");
