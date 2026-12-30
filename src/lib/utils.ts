import clsx, { type ClassValue } from "clsx";

export const cn = (...v: ClassValue[]) => clsx(v);

/** Make Mongo documents safe to pass to client components. */
export const ser = <T,>(x: T): T => JSON.parse(JSON.stringify(x));

export function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}

export function readMinutes(text: string) {
  return Math.max(1, Math.round(text.trim().split(/\s+/).length / 200));
}

const NE_DIGITS = "०१२३४५६७८९";
export function digits(v: string | number, lang: string) {
  const s = String(v);
  return lang === "ne" ? s.replace(/\d/g, (d) => NE_DIGITS[Number(d)]) : s;
}

export function fmtDate(d: string | Date, lang = "en", opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  const date = typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(d + "T00:00:00Z") : new Date(d);
  const s = new Intl.DateTimeFormat(lang === "ne" ? "ne-NP" : "en-GB", { timeZone: "Asia/Kathmandu", ...opts }).format(date);
  return s;
}

export function fmtNPR(n: number, lang = "en") {
  return new Intl.NumberFormat(lang === "ne" ? "ne-NP" : "en-NP", { style: "currency", currency: "NPR", maximumFractionDigits: 0 }).format(n);
}

export function dayKeyNepal(d: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(d);
}

export const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "http://localhost:3000").replace(/\/$/, "").replace(/^(?!http)/, "https://");
