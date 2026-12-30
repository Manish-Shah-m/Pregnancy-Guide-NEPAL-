import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { WeekOverride } from "@/lib/models";
import { WeekEditor } from "@/components/AdminClient";

export const metadata = { title: "Pregnancy weeks" };

export default async function Page() {
  await requireRole(["admin", "editor"], "/admin/weeks");
  await connectDB();
  const docs = await WeekOverride.find().lean();
  const overrides = Object.fromEntries(docs.map((d) => [d.week as number, { development: d.development as string | undefined, mother: d.mother as string | undefined, milestone: d.milestone as string | undefined }]));
  return (<div><h1 className="font-display text-4xl">Pregnancy week content</h1><p className="mb-6 mt-1 max-w-2xl text-sm text-slate">Edits override the built-in text for the baby&apos;s development, the mother&apos;s body and the milestone. Everything else on a week page comes from the reviewed built-in content. Nutrition, breastfeeding, newborn, vaccination and infant development guides are managed as articles or in the codebase (see README).</p><WeekEditor overrides={overrides} /></div>);
}
