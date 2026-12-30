"use server";
import { z } from "zod";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { actionUser, destroySession, hashPassword, verifyPassword } from "@/lib/auth";
import { Appointment, Bookmark, CommunityComment, CommunityPost, CommunityReport, JournalEntry, MealPlan, MoodEntry, PregnancyProfile, Reminder, User, VaccinationRecord } from "@/lib/models";
import { LANG_COOKIE, isLang } from "@/lib/i18n";
import { PROVINCES } from "@/lib/nepal";
import { run, str, type State } from "./util";

export async function setLanguageAction(lang: string) {
  if (!isLang(lang)) return;
  (await cookies()).set(LANG_COOKIE, lang, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  revalidatePath("/", "layout");
}

export async function updateProfileAction(_: State, fd: FormData): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    const province = str(fd, "province");
    const district = str(fd, "district");
    const d = z.object({ name: z.string().min(2, "Please enter your name.").max(80), persona: z.enum(["expecting", "new_mother", "caregiver"]), language: z.enum(["en", "ne"]) })
      .parse({ name: str(fd, "name"), persona: str(fd, "persona"), language: str(fd, "language") });
    const validGeo = province in PROVINCES && PROVINCES[province].districts.includes(district);
    await User.updateOne({ _id: u._id }, { ...d, province: validGeo ? province : undefined, district: validGeo ? district : undefined, emailReminders: fd.get("emailReminders") === "on" });
    await setLanguageAction(d.language);
    revalidatePath("/account");
    return { ok: true, message: "Profile saved." };
  });
}

export async function changePasswordAction(_: State, fd: FormData): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    const cur = String(fd.get("current") ?? "");
    const next = z.string().min(8, "Use at least 8 characters.").regex(/[A-Za-z]/, "Include a letter.").regex(/\d/, "Include a number.").parse(String(fd.get("next") ?? ""));
    const full = await User.findById(u._id).select("+passwordHash");
    if (!full || !(await verifyPassword(cur, full.passwordHash))) return { ok: false, error: "Your current password is not correct." };
    await User.updateOne({ _id: u._id }, { passwordHash: await hashPassword(next) });
    return { ok: true, message: "Password changed." };
  });
}

export async function deleteAccountAction(_: State, fd: FormData): Promise<State> {
  const res = await run(async () => {
    const u = await actionUser();
    if (str(fd, "confirm") !== "DELETE") return { ok: false, error: "Type DELETE to confirm." };
    const full = await User.findById(u._id).select("+passwordHash");
    if (!full || !(await verifyPassword(String(fd.get("password") ?? ""), full.passwordHash))) return { ok: false, error: "Your password is not correct." };
    const q = { userId: u._id };
    await Promise.all([
      PregnancyProfile.deleteMany(q), Appointment.deleteMany(q), Reminder.deleteMany(q), MealPlan.deleteMany(q), MoodEntry.deleteMany(q),
      JournalEntry.deleteMany(q), VaccinationRecord.deleteMany(q), Bookmark.deleteMany(q), CommunityReport.deleteMany({ reporterId: u._id }),
      // community posts are removed too so no personal content remains
      CommunityPost.deleteMany(q), CommunityComment.deleteMany(q),
    ]);
    await User.deleteOne({ _id: u._id });
    await destroySession();
    return { ok: true };
  });
  if (res.ok) redirect("/?deleted=1");
  return res;
}
