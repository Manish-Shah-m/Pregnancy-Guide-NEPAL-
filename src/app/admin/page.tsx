import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { AnalyticsEvent, Article, CommunityComment, CommunityPost, CommunityReport, User } from "@/lib/models";
import { RegChart, SeedButton } from "@/components/AdminClient";
import { addDays, todayKey } from "@/lib/pregnancy";

export const metadata = { title: "Analytics" };
const day = 86_400_000;

export default async function Page() {
  const me = await requireRole(["admin", "editor"]);
  await connectDB();
  const s30 = new Date(Date.now() - 30 * day), s7 = new Date(Date.now() - 7 * day);
  const grp = (type: string) => AnalyticsEvent.aggregate([{ $match: { type, at: { $gte: s30 } } }, { $group: { _id: "$key", n: { $sum: 1 } } }, { $sort: { n: -1 } }, { $limit: 6 }]);
  const [users, active7, active30, regs, articles, weeks, searches, finder, posts, comments, openReports] = await Promise.all([
    User.estimatedDocumentCount(), User.countDocuments({ lastActiveAt: { $gte: s7 } }), User.countDocuments({ lastActiveAt: { $gte: s30 } }),
    User.aggregate([{ $match: { createdAt: { $gte: s30 } } }, { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: "Asia/Kathmandu" } }, n: { $sum: 1 } } }]),
    Article.find({ status: "published" }).sort({ views: -1 }).limit(5).select("title views slug").lean(),
    grp("week_view"), grp("search"), AnalyticsEvent.countDocuments({ type: "finder_search", at: { $gte: s30 } }),
    CommunityPost.countDocuments({ createdAt: { $gte: s30 } }), CommunityComment.countDocuments({ createdAt: { $gte: s30 } }), CommunityReport.countDocuments({ status: "open" }),
  ]);
  const map = new Map<string, number>(regs.map((r: { _id: string; n: number }) => [r._id, r.n]));
  const t = todayKey(); const series = Array.from({ length: 30 }, (_, i) => { const d = addDays(t, i - 29); return { day: d, n: map.get(d) ?? 0 }; });
  const stat = (l: string, v: number | string, sub?: string) => <div className="rounded-2xl bg-white p-5"><p className="text-xs font-bold uppercase tracking-wider text-slate">{l}</p><p className="mt-1 font-display text-4xl num">{v}</p>{sub && <p className="text-xs text-slate">{sub}</p>}</div>;
  const list = (title: string, rows: { k: string; n: number }[], empty = "No data yet.") => <section className="rounded-2xl bg-white p-5"><h2 className="font-display text-xl">{title}</h2><ol className="mt-3 space-y-1.5 text-sm">{rows.map((r, i) => <li key={r.k + i} className="flex justify-between gap-3"><span className="truncate">{i + 1}. {r.k}</span><b className="num">{r.n}</b></li>)}{!rows.length && <li className="text-slate">{empty}</li>}</ol></section>;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="font-display text-4xl">Analytics</h1><p className="text-sm text-slate">Aggregate numbers only. Personal and health records are never shown here.</p></div>{me.role === "admin" && <SeedButton />}</div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{stat("Registered users", users)}{stat("Signed in, 7 days", active7)}{stat("Signed in, 30 days", active30)}{stat("Open reports", openReports, "community")}</div>
      <section className="rounded-2xl bg-white p-5"><h2 className="font-display text-xl">New registrations, last 30 days</h2><RegChart data={series} /></section>
      <div className="grid gap-4 lg:grid-cols-3">
        {list("Popular articles", articles.map((a) => ({ k: a.title as string, n: (a.views as number) ?? 0 })))}
        {list("Popular pregnancy weeks (30 d)", weeks.map((w: { _id: string; n: number }) => ({ k: `Week ${w._id}`, n: w.n })))}
        {list("Most searched resources (30 d)", searches.map((w: { _id: string; n: number }) => ({ k: w._id, n: w.n })))}
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">{stat("Finder searches (30 d)", finder)}{stat("Community posts (30 d)", posts)}{stat("Community replies (30 d)", comments)}</div>
    </div>
  );
}
