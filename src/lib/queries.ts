import "server-only";
import { connectDB } from "./db";
import { Appointment, Bookmark, JournalEntry, MealPlan, MoodEntry, PregnancyProfile, Reminder, VaccinationRecord } from "./models";
import { decrypt } from "./crypto";
import { ser } from "./utils";

export type Profile = { lmp?: string; edd?: string; eddProvided?: boolean; status: "pregnant" | "delivered" | "ended"; birthDate?: string; babyName?: string; diet: "veg" | "egg" | "nonveg"; firstPregnancy?: boolean };
export type Appt = { _id: string; type: string; title: string; date: string; facility?: string; notes?: string; status: "scheduled" | "completed"; remindMinutes: number; emailReminder: boolean };
export type Rem = { _id: string; title: string; kind: string; time: string; notes?: string; active: boolean };

export async function getProfile(userId: string): Promise<Profile | null> {
  await connectDB();
  const p = await PregnancyProfile.findOne({ userId }).lean();
  return p ? (ser(p) as Profile) : null;
}

export async function getAppointments(userId: string): Promise<Appt[]> {
  await connectDB();
  return ser(await Appointment.find({ userId }).sort({ date: 1 }).limit(500).lean()) as Appt[];
}

export async function getReminders(userId: string): Promise<Rem[]> {
  await connectDB();
  return ser(await Reminder.find({ userId }).sort({ time: 1 }).limit(60).lean()) as Rem[];
}

export async function getBookmarkSlugs(userId: string): Promise<string[]> {
  await connectDB();
  return (await Bookmark.find({ userId }).sort({ createdAt: -1 }).limit(300).lean()).map((b) => b.slug as string);
}

export async function getMealPlan(userId: string, date: string) {
  await connectDB();
  const p = await MealPlan.findOne({ userId, date }).lean();
  return (p ? ser(p).items : []) as { slot: string; mealId: string; done: boolean }[];
}

export async function getVaccinationRecords(userId: string) {
  await connectDB();
  return (await VaccinationRecord.find({ userId }).lean()).map((r) => ({ key: r.key as string, givenOn: r.givenOn as string }));
}

export type Journal = { _id: string; title: string; body: string; mood?: string; prompt?: string; at: string; dayKey: string };
export type Mood = { _id: string; mood: string; intensity: number; factors: string[]; note: string; at: string; dayKey: string };

export async function getJournal(userId: string, limit = 500): Promise<Journal[]> {
  await connectDB();
  const docs = ser(await JournalEntry.find({ userId }).sort({ at: -1 }).limit(limit).lean()) as Journal[];
  return docs.map((d) => ({ ...d, title: decrypt(d.title), body: decrypt(d.body) }));
}

export async function getMoods(userId: string, limit = 800): Promise<Mood[]> {
  await connectDB();
  const docs = ser(await MoodEntry.find({ userId }).sort({ at: -1 }).limit(limit).lean()) as Mood[];
  return docs.map((d) => ({ ...d, note: decrypt(d.note) }));
}
