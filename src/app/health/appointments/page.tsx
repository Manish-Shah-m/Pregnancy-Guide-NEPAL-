import type { Metadata } from "next";
import { requireUser } from "@/lib/auth";
import { getAppointments, getReminders } from "@/lib/queries";
import { AppointmentManager } from "@/components/AppointmentManager";

export const metadata: Metadata = { title: "Appointments & reminders", robots: { index: false } };

export default async function Page() {
  const user = await requireUser("/health/appointments");
  const [appts, reminders] = await Promise.all([getAppointments(user._id), getReminders(user._id)]);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="eyebrow">Antenatal care</p>
      <h1 className="mt-3 font-display text-5xl leading-tight">Appointments &amp; reminders</h1>
      <p className="mb-10 mt-3 max-w-2xl text-ink-2">Keep every check-up, scan, test and vaccination in one place. Nepal&apos;s safe motherhood protocol suggests antenatal visits around the 4th, 6th, 8th and 9th months; WHO recommends at least eight contacts. Ask your health worker which schedule fits you.</p>
      <AppointmentManager appts={appts} reminders={reminders} emailVerified={Boolean(user.emailVerifiedAt)} />
    </div>
  );
}
