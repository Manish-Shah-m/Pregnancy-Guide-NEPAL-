import { requireRole } from "@/lib/auth";
import { ArticleEditor } from "@/components/AdminClient";

export const metadata = { title: "New article" };

export default async function Page() {
  await requireRole(["admin", "editor"], "/admin/articles/new");
  return (<div><h1 className="mb-6 font-display text-4xl">New article</h1><ArticleEditor /></div>);
}
