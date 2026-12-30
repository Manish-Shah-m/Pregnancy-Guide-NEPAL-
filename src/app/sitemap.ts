import type { MetadataRoute } from "next";
import { listArticles } from "@/lib/content";
import { APP_URL } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { items } = await listArticles({ limit: 500 });
  const staticPaths = ["", "/pregnancy", "/health", "/health/nutrition", "/health/safety", "/baby", "/baby/breastfeeding", "/baby/newborn-care", "/baby/vaccination", "/baby/development", "/baby/postpartum", "/discover", "/discover/articles", "/discover/find-care", "/discover/community", "/discover/community/guidelines", "/about", "/privacy", "/terms", "/contact"];
  return [
    ...staticPaths.map((p) => ({ url: `${APP_URL}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...Array.from({ length: 40 }, (_, i) => ({ url: `${APP_URL}/pregnancy/week/${i + 1}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...items.map((a) => ({ url: `${APP_URL}/discover/articles/${a.slug}`, lastModified: a.reviewedAt ?? a.publishedAt, priority: 0.8 })),
  ];
}
