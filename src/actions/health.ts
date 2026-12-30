"use server";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { Types } from "mongoose";
import { actionUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Appointment, Bookmark, MealPlan, Reminder, VaccinationRecord } from "@/lib/models";
import { isKey } from "@/lib/pregnancy";
import { MEALS } from "@/data/nutrition";
import { VACCINES } from "@/data/baby";
import { run, type State } from "./util";

const oid = (id: string) => (Types.ObjectId.isValid(id) ? new Types.ObjectId(id) : null);

const apptSchema = z.object({
  id: z.string().optional(),
  type: z.enum(["antenatal", "ultrasound", "lab", "vaccination", "consultation", "postnatal", "other"]),
  title: z.string().min(2, "Give the appointment a short title.").max(120),
  when: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, "Choose a date and time."),
  facility: z.string().max(160).optional(),
  notes: z.string().max(600).optional(),
  remindMinutes: z.number().int().min(0).max(60 * 24 * 7),
  emailReminder: z.boolean(),
});
export type ApptInput = z.input<typeof apptSchema>;

export async function saveAppointmentAction(input: ApptInput): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    const d = apptSchema.parse(input);
    const date = new Date(`${d.when}:00+05:45`); // entered in Nepal time
    if (Number.isNaN(date.getTime())) return { ok: false, error: "That date is not valid." };
    const doc = { type: d.type, title: d.title, date, facility: d.facility, notes: d.notes, remindMinutes: d.remindMinutes, emailReminder: d.emailReminder, reminderSentAt: undefined };
    if (d.id) {
      const id = oid(d.id);
      if (!id) return { ok: false, error: "Appointment not found." };
      const r = await Appointment.updateOne({ _id: id, userId: u._id }, { $set: doc, $unset: { reminderSentAt: 1 } });
      if (!r.matchedCount) return { ok: false, error: "Appointment not found." };
    } else {
      if ((await Appointment.countDocuments({ userId: u._id })) > 500) return { ok: false, error: "You have reached the appointment limit." };
      await Appointment.create({ ...doc, userId: u._id });
    }
    revalidatePath("/health/appointments");
    revalidatePath("/my-pregnancy");
    return { ok: true };
  });
}

export async function appointmentStatusAction(id: string, done: boolean): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    await Appointment.updateOne({ _id: oid(id) ?? undefined, userId: u._id }, { status: done ? "completed" : "scheduled" });
    revalidatePath("/health/appointments");
    revalidatePath("/my-pregnancy");
  });
}

export async function deleteAppointmentAction(id: string): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    await Appointment.deleteOne({ _id: oid(id) ?? undefined, userId: u._id });
    revalidatePath("/health/appointments");
    revalidatePath("/my-pregnancy");
  });
}

const reminderSchema = z.object({
  title: z.string().min(2, "Give the reminder a name.").max(100),
  kind: z.enum(["medication", "water", "checkup", "other"]),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Choose a time."),
  notes: z.string().max(200).optional(),
});
export async function saveReminderAction(input: z.input<typeof reminderSchema>): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    const d = reminderSchema.parse(input);
    if ((await Reminder.countDocuments({ userId: u._id })) >= 30) return { ok: false, error: "You can keep up to 30 reminders." };
    await Reminder.create({ ...d, userId: u._id });
    revalidatePath("/health/appointments");
    revalidatePath("/my-pregnancy");
  });
}
export async function deleteReminderAction(id: string): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    await Reminder.deleteOne({ _id: oid(id) ?? undefined, userId: u._id });
    revalidatePath("/health/appointments");
    revalidatePath("/my-pregnancy");
  });
}
export async function toggleReminderAction(id: string, active: boolean): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    await Reminder.updateOne({ _id: oid(id) ?? undefined, userId: u._id }, { active });
    revalidatePath("/health/appointments");
  });
}

// ---- Meal planner ----
const SLOTS = ["breakfast", "lunch", "snack", "dinner"];
export async function setMealAction(date: string, slot: string, mealId: string): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    if (!isKey(date) || !SLOTS.includes(slot)) return { ok: false, error: "Invalid selection." };
    if (mealId && !MEALS.some((m) => m.id === mealId && m.slot === slot)) return { ok: false, error: "Unknown meal." };
    const plan = (await MealPlan.findOne({ userId: u._id, date })) ?? new MealPlan({ userId: u._id, date, items: [] });
    plan.items = plan.items.filter((i: { slot: string }) => i.slot !== slot);
    if (mealId) plan.items.push({ slot, mealId, done: false });
    await plan.save();
    revalidatePath("/health/nutrition");
  });
}
export async function getMealPlanAction(date: string): Promise<{ slot: string; mealId: string; done: boolean }[]> {
  try {
    const u = await actionUser();
    if (!isKey(date)) return [];
    await connectDB();
    const p = await MealPlan.findOne({ userId: u._id, date }).lean();
    return (p?.items ?? []).map((i: { slot: string; mealId: string; done: boolean }) => ({ slot: i.slot, mealId: i.mealId, done: Boolean(i.done) }));
  } catch {
    return [];
  }
}

export async function toggleMealDoneAction(date: string, slot: string): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    const plan = await MealPlan.findOne({ userId: u._id, date });
    const item = plan?.items.find((i: { slot: string }) => i.slot === slot);
    if (!plan || !item) return { ok: false, error: "Choose a meal first." };
    item.done = !item.done;
    await plan.save();
    revalidatePath("/health/nutrition");
  });
}

// ---- Bookmarks ----
export async function toggleBookmarkAction(slug: string): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    const exists = await Bookmark.findOne({ userId: u._id, slug });
    if (exists) { await exists.deleteOne(); revalidatePath("/my-pregnancy"); return { ok: true, saved: false }; }
    if ((await Bookmark.countDocuments({ userId: u._id })) >= 300) return { ok: false, error: "Bookmark limit reached." };
    await Bookmark.create({ userId: u._id, slug });
    revalidatePath("/my-pregnancy");
    return { ok: true, saved: true };
  });
}

// ---- Vaccination records ----
export async function setVaccineAction(key: string, givenOn: string | null): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    if (!VACCINES.some((v) => v.key === key)) return { ok: false, error: "Unknown vaccine." };
    if (!givenOn) await VaccinationRecord.deleteOne({ userId: u._id, key });
    else {
      if (!isKey(givenOn)) return { ok: false, error: "Enter a valid date." };
      await VaccinationRecord.updateOne({ userId: u._id, key }, { givenOn }, { upsert: true });
    }
    revalidatePath("/baby/vaccination");
    revalidatePath("/my-pregnancy");
  });
}
