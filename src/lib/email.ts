import "server-only";
import { APP_URL } from "./utils";

export const emailConfigured = Boolean(process.env.RESEND_API_KEY);

/**
 * Sends transactional email through Resend (https://resend.com/docs/api-reference/emails/send-email).
 * Without RESEND_API_KEY the message is logged server-side (development only helper).
 */
export async function sendEmail(to: string, subject: string, html: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== "production") console.log(`[email:dev] to=${to} subject=${subject}\n${html.replace(/<[^>]+>/g, " ")}`);
    return false;
  }
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.EMAIL_FROM || "Pregnancy Guide Nepal <onboarding@resend.dev>", to, subject, html }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

export function emailShell(title: string, body: string, cta?: { href: string; label: string }) {
  return `<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;color:#16224a">
  <h2 style="font-family:Georgia,serif">${title}</h2><p style="line-height:1.6">${body}</p>
  ${cta ? `<p><a href="${cta.href}" style="background:#ea7458;color:#0b1330;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700">${cta.label}</a></p><p style="font-size:12px;color:#5b6a85">If the button does not work, copy this link: ${cta.href}</p>` : ""}
  <hr style="border:none;border-top:1px solid #ddd"/><p style="font-size:12px;color:#5b6a85">Pregnancy Guide Nepal — educational information, not medical advice. ${APP_URL}</p></div>`;
}
