import { NextRequest } from "next/server";
import { connectDB, dbConfigured } from "@/lib/db";
import { Appointment, User } from "@/lib/models";
import { emailShell, sendEmail } from "@/lib/email";
import { APP_URL } from "@/lib/utils";

export const dynamic = "force-dynamic";

/**
 * Sends appointment reminder emails. Invoked by Vercel Cron (see vercel.json), which sends
 * `Authorization: Bearer $CRON_SECRET`. Hobby plans allow one run per day, so reminders are
 * sent for appointments in the next 48 hours at most once each.
 */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!dbConfigured) return Response.json({ sent: 0 });
  await connectDB();
  const now = new Date();
  const due = await Appointment.find({ emailReminder: true, status: "scheduled", remindMinutes: { $gt: 0 }, reminderSentAt: { $exists: false }, date: { $gt: now, $lt: new Date(now.getTime() + 48 * 3600_000) } }).limit(200).lean();
  let sent = 0;
  for (const a of due) {
    if (new Date(a.date).getTime() - a.remindMinutes * 60_000 > now.getTime() + 12 * 3600_000) continue; // not yet in the reminder window
    const u = await User.findById(a.userId).select("email name emailVerifiedAt emailReminders status").lean();
    if (!u || u.status !== "active" || !u.emailVerifiedAt) continue;
    const when = new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Kathmandu" }).format(new Date(a.date));
    const ok = await sendEmail(u.email, `Reminder: ${a.title}`, emailShell(`Appointment reminder`, `Namaste ${u.name}, this is a reminder of your appointment <b>${a.title}</b> on ${when}${a.facility ? ` at ${a.facility}` : ""}.`, { href: `${APP_URL}/health/appointments`, label: "View appointments" }));
    if (ok) { await Appointment.updateOne({ _id: a._id }, { reminderSentAt: new Date() }); sent++; }
  }
  return Response.json({ sent });
}
