import { requireUser } from "@/lib/auth";
import { getJournal, getMoods } from "@/lib/queries";
import { DiaryPages } from "@/components/DiaryPages";

export default async function Page() {
  const user = await requireUser("/health/wellness/pages");
  const [entries, moods] = await Promise.all([getJournal(user._id), getMoods(user._id)]);
  return <DiaryPages entries={entries} moods={moods} />;
}
