"use server";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { Types } from "mongoose";
import { actionUser } from "@/lib/auth";
import { JournalEntry, MoodEntry } from "@/lib/models";
import { encrypt } from "@/lib/crypto";
import { dayKeyNepal } from "@/lib/utils";
import { FACTORS, MOOD_KEYS } from "@/data/wellness";
import { run, type State } from "./util";

const moodSchema = z.object({
  mood: z.string().refine((m) => MOOD_KEYS.includes(m), "Choose how you feel."),
  intensity: z.number().int().min(1).max(5),
  factors: z.array(z.string().refine((f) => FACTORS.includes(f))).max(12),
  note: z.string().max(1000).optional(),
});

export async function saveMoodAction(input: z.input<typeof moodSchema>): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    const d = moodSchema.parse(input);
    const at = new Date();
    await MoodEntry.create({ userId: u._id, mood: d.mood, intensity: d.intensity, factors: d.factors, note: encrypt(d.note), at, dayKey: dayKeyNepal(at) });
    revalidatePath("/health/wellness", "layout");
    return { ok: true, message: "Saved to your diary." };
  });
}

export async function deleteMoodAction(id: string): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    if (!Types.ObjectId.isValid(id)) return { ok: false, error: "Not found." };
    await MoodEntry.deleteOne({ _id: id, userId: u._id });
    revalidatePath("/health/wellness", "layout");
  });
}

const journalSchema = z.object({
  id: z.string().optional(),
  title: z.string().max(140).optional(),
  body: z.string().min(1, "Write a few words before saving.").max(20000),
  mood: z.string().refine((m) => !m || MOOD_KEYS.includes(m)).optional(),
  prompt: z.string().max(200).optional(),
});

export async function saveJournalAction(input: z.input<typeof journalSchema>): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    const d = journalSchema.parse(input);
    const fields = { title: encrypt(d.title), body: encrypt(d.body), mood: d.mood || undefined, prompt: d.prompt };
    if (d.id) {
      if (!Types.ObjectId.isValid(d.id)) return { ok: false, error: "Entry not found." };
      const r = await JournalEntry.updateOne({ _id: d.id, userId: u._id }, { $set: fields });
      if (!r.matchedCount) return { ok: false, error: "Entry not found." };
    } else {
      const at = new Date();
      await JournalEntry.create({ ...fields, userId: u._id, at, dayKey: dayKeyNepal(at) });
    }
    revalidatePath("/health/wellness", "layout");
    return { ok: true, message: "Saved. This page is only visible to you." };
  });
}

export async function deleteJournalAction(id: string): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    if (!Types.ObjectId.isValid(id)) return { ok: false, error: "Not found." };
    await JournalEntry.deleteOne({ _id: id, userId: u._id });
    revalidatePath("/health/wellness", "layout");
  });
}
