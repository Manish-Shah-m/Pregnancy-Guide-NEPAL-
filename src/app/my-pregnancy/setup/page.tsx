import type { Metadata } from "next";
import { requireUser } from "@/lib/auth";
import { getProfile } from "@/lib/queries";
import { TrackerForm } from "@/components/TrackerForm";
import { DeliveredForm } from "@/components/PregnancyForms";

export const metadata: Metadata = { title: "Pregnancy details" };

export default async function Page() {
  const user = await requireUser("/my-pregnancy/setup");
  const p = await getProfile(user._id);
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="eyebrow">Pregnancy profile</p>
      <h1 className="mt-3 font-display text-5xl leading-tight">Tell us where you are.</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-2">We only need a date. Everything else is optional and helps us personalise nutrition and the healthcare finder. <span className="font-semibold">Your pregnancy details are visible only to you.</span></p>
      <div className="mt-12"><TrackerForm save initial={{ lmp: p?.lmp, edd: p?.edd, eddProvided: p?.eddProvided, diet: p?.diet, firstPregnancy: p?.firstPregnancy, province: user.province, district: user.district }} /></div>
      <section className="mt-20 rounded-3xl bg-sand/50 p-8" aria-labelledby="born">
        <h2 id="born" className="font-display text-3xl">Has your baby arrived?</h2>
        <p className="mb-6 mt-2 max-w-xl text-ink-2">Congratulations! Tell us the birth date and your dashboard will move to postpartum recovery, breastfeeding, vaccination and baby development.</p>
        <DeliveredForm />
      </section>
    </div>
  );
}
