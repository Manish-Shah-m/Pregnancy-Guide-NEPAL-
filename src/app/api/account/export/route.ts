import { getSessionUser } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Appointment, Bookmark, CommunityComment, CommunityPost, JournalEntry, MealPlan, MoodEntry, PregnancyProfile, Reminder, VaccinationRecord } from "@/lib/models";
import { decrypt } from "@/lib/crypto";
import { rateLimit } from "@/lib/ratelimit";

export const dynamic = "force-dynamic";

// Data export: only ever returns the signed-in user's own records.
export async function GET() {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Please sign in." }, { status: 401 });
  if (!(await rateLimit("export", 5, 3600, user._id))) return Response.json({ error: "Too many exports. Try again later." }, { status: 429 });
  await connectDB();
  const q = { userId: user._id };
  const [pregnancy, appointments, reminders, meals, moods, journal, vaccines, bookmarks, posts, comments] = await Promise.all([
    PregnancyProfile.findOne(q).lean(), Appointment.find(q).lean(), Reminder.find(q).lean(), MealPlan.find(q).lean(), MoodEntry.find(q).lean(),
    JournalEntry.find(q).lean(), VaccinationRecord.find(q).lean(), Bookmark.find(q).lean(), CommunityPost.find(q).lean(), CommunityComment.find(q).lean(),
  ]);
  const body = {
    exportedAt: new Date().toISOString(),
    account: { name: user.name, email: user.email, persona: user.persona, language: user.language, province: user.province, district: user.district, createdAt: user.createdAt },
    pregnancy, appointments, reminders, mealPlans: meals,
    moodEntries: moods.map((m) => ({ ...m, note: decrypt(m.note) })),
    journalEntries: journal.map((j) => ({ ...j, title: decrypt(j.title), body: decrypt(j.body) })),
    vaccinationRecords: vaccines, bookmarks: bookmarks.map((b) => b.slug), communityPosts: posts, communityComments: comments,
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { "Content-Type": "application/json", "Content-Disposition": 'attachment; filename="pregnancy-guide-nepal-my-data.json"', "Cache-Control": "no-store" } });
}
