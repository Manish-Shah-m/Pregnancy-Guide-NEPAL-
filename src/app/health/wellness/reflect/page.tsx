import { requireUser } from "@/lib/auth";
import { getJournal, getMoods } from "@/lib/queries";
import { DiaryReflect, type Moment } from "@/components/DiaryReflect";

export default async function Page() {
  const user = await requireUser("/health/wellness/reflect");
  const [entries, moods] = await Promise.all([getJournal(user._id), getMoods(user._id)]);
  // Only moods and timestamps are sent to the chart component, never diary text.
  const moments: Moment[] = [
    ...moods.map((m) => ({ dayKey: m.dayKey, mood: m.mood, at: m.at, factors: m.factors })),
    ...entries.filter((e) => e.mood).map((e) => ({ dayKey: e.dayKey, mood: e.mood as string, at: e.at })),
  ];
  return <DiaryReflect moments={moments} />;
}
