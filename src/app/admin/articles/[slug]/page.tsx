import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth";
import { getArticle } from "@/lib/content";
import { ArticleEditor } from "@/components/AdminClient";

export const metadata = { title: "Edit article" };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await requireRole(["admin", "editor"], `/admin/articles/${slug}`);
  const a = await getArticle(slug, true);
  if (!a) notFound();
  return (
    <div><h1 className="mb-6 font-display text-4xl">Edit article</h1>
      <ArticleEditor initial={{ originalSlug: a.slug, slug: a.slug, title: a.title, description: a.description, category: a.category, tags: a.tags.join(", "), body: a.body, author: a.author, reviewer: a.reviewer ?? "", reviewStatus: a.reviewStatus, reviewedAt: a.reviewedAt?.slice(0, 10) ?? "", status: a.status, image: a.image ?? "", references: a.references.map((r) => `${r.title} | ${r.org} | ${r.url}`).join("\n") }} /></div>
  );
}
