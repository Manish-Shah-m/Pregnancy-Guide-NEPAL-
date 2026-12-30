"use server";
import { revalidatePath } from "next/cache";
import { actionUser } from "@/lib/auth";
import { PregnancyProfile, User } from "@/lib/models";
import { addDays, computePregnancy, isKey, todayKey, validatePregnancyInput, diffDays } from "@/lib/pregnancy";
import { PROVINCES } from "@/lib/nepal";
import { run, str, type State } from "./util";

export async function savePregnancyAction(_: State, fd: FormData): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    const lmp = str(fd, "lmp");
    const edd = str(fd, "edd");
    const err = validatePregnancyInput(lmp || undefined, edd || undefined);
    if (err) return { ok: false, error: err };
    // A due date confirmed by a clinician/ultrasound takes priority for dating.
    const effLmp = edd ? addDays(edd, -280) : lmp;
    const calc = computePregnancy({ lmp: effLmp, edd: edd || undefined });
    if (!calc) return { ok: false, error: "Could not calculate dates from that input." };
    const diet = ["veg", "egg", "nonveg"].includes(str(fd, "diet")) ? str(fd, "diet") : "veg";
    const province = str(fd, "province");
    const district = str(fd, "district");
    await PregnancyProfile.updateOne(
      { userId: u._id },
      { $set: { lmp: calc.lmp, edd: calc.edd, eddProvided: Boolean(edd), status: "pregnant", diet, firstPregnancy: fd.get("firstPregnancy") === "on" }, $unset: { birthDate: 1 } },
      { upsert: true },
    );
    if (province in PROVINCES && PROVINCES[province].districts.includes(district)) await User.updateOne({ _id: u._id }, { province, district });
    revalidatePath("/my-pregnancy", "layout");
    return { ok: true, message: "Pregnancy details saved." };
  });
}

export async function markDeliveredAction(_: State, fd: FormData): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    const birthDate = str(fd, "birthDate");
    if (!isKey(birthDate) || diffDays(birthDate, todayKey()) > 0) return { ok: false, error: "Enter a valid birth date that is not in the future." };
    const babyName = str(fd, "babyName").slice(0, 60);
    await PregnancyProfile.updateOne({ userId: u._id }, { $set: { status: "delivered", birthDate, babyName } }, { upsert: true });
    await User.updateOne({ _id: u._id }, { persona: "new_mother" });
    revalidatePath("/my-pregnancy", "layout");
    return { ok: true, message: "Congratulations. We have switched your dashboard to postnatal support." };
  });
}

export async function reopenPregnancyAction(): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    await PregnancyProfile.updateOne({ userId: u._id }, { $set: { status: "pregnant" }, $unset: { birthDate: 1 } });
    revalidatePath("/my-pregnancy", "layout");
  });
}
