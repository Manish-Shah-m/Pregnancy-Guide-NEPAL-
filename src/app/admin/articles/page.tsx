import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { listArticles } from "@/lib/content";
import { ArticleStatusButtons } from "@/components/AdminClient";
import { cn, fmtDate } from "@/lib/utils";

export const metadata = { title: "Articles" };

export default async function Page() {
  await requireRole(["admin", "editor"], "/admin/articles");
  const { items } = await listArticles({ status: "all", limit: 200 });
  return (
    <div>
      <div className="flex items-center justify-between"><h1 className="font-display text-4xl">Articles</h1><Link href="/admin/articles/new" className="btn btn-primary">New article</Link></div>
      <div className="scrollx mt-6 rounded-2xl bg-white"><table className="w-full min-w-[720px] text-left text-sm">
        <thead className="text-xs uppercase tracking-wider text-slate"><tr><th className="p-3">Title</th><th className="p-3">Category</th><th className="p-3">Status</th><th className="p-3">Medical review</th><th className="p-3">Views</th><th className="p-3">Actions</th></tr></thead>
        <tbody>{items.map((a) => (
          <tr key={a.slug} className="border-t border-ink/10"><td className="p-3"><Link href={`/admin/articles/${a.slug}`} className="font-semibold underline">{a.title}</Link></td><td className="p-3">{a.category}</td>
            <td className="p-3"><span className={cn("rounded-full px-2 py-0.5 text-xs font-bold", a.status === "published" ? "bg-lavender-soft" : a.status === "draft" ? "bg-butter" : "bg-ink/10")}>{a.status}</span></td>
            <td className="p-3 text-xs">{a.reviewStatus === "reviewed" ? "Reviewed" : "Pending clinician"}{a.reviewedAt ? ` · ${fmtDate(a.reviewedAt)}` : ""}</td><td className="p-3 num">{a.views ?? 0}</td><td className="p-3"><ArticleStatusButtons slug={a.slug} status={a.status} /></td></tr>))}</tbody></table></div>
    </div>
  );
}
