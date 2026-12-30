import "server-only";
import { connectDB, dbConfigured } from "./db";
import { AnalyticsEvent, Article, WeekOverride } from "./models";
import { SEED_ARTICLES } from "@/data/articles";
import { IMG } from "./images";
import { readMinutes, ser } from "./utils";

export type ArticleView = {
  slug: string; title: string; description: string; category: string; tags: string[]; body: string; author: string; reviewer?: string;
  reviewStatus: "pending" | "reviewed"; reviewedAt?: string; publishedAt: string; status: "draft" | "published" | "archived";
  references: { title: string; org: string; url: string }[]; image?: string; readMin: number; views?: number;
};

const SEED_PUBLISHED = "2026-09-01T00:00:00.000Z";
const SEED_REVIEWED = "2026-12-01T00:00:00.000Z";

const seedViews: ArticleView[] = SEED_ARTICLES.map((a) => ({
  ...a, author: "Pregnancy Guide Nepal editorial team", reviewStatus: "pending", reviewedAt: SEED_REVIEWED, publishedAt: SEED_PUBLISHED, status: "published", readMin: readMinutes(a.body),
}));

type Doc = Record<string, unknown> & { body: string };
function toView(d: Doc): ArticleView {
  const o = ser(d) as unknown as ArticleView;
  return { ...o, tags: o.tags ?? [], references: o.references ?? [], readMin: readMinutes(d.body) };
}

export const articleImage = (key?: string) => (key && key in IMG ? IMG[key as keyof typeof IMG] : IMG.expecting);

let seeded = false;
export async function seedArticles(force = false) {
  await connectDB();
  if (!force && seeded) return 0;
  const n = await Article.estimatedDocumentCount();
  let added = 0;
  if (n === 0 || force) {
    for (const a of seedViews) {
      const r = await Article.updateOne({ slug: a.slug }, { $setOnInsert: { ...a, publishedAt: new Date(a.publishedAt), reviewedAt: a.reviewedAt ? new Date(a.reviewedAt) : undefined } }, { upsert: true });
      added += r.upsertedCount;
    }
  }
  seeded = true;
  return added;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function listArticles(opts: { q?: string; category?: string; page?: number; limit?: number; status?: string; slugs?: string[] } = {}) {
  const { q, category, page = 1, limit = 12, status = "published", slugs } = opts;
  if (dbConfigured) {
    try {
      await seedArticles();
      const filter: Record<string, unknown> = {};
      if (status !== "all") filter.status = status;
      if (category) filter.category = category;
      if (slugs) filter.slug = { $in: slugs };
      if (q) {
        const r = new RegExp(esc(q), "i");
        filter.$or = [{ title: r }, { description: r }, { tags: r }, { body: r }];
      }
      const [docs, total] = await Promise.all([
        Article.find(filter).sort({ publishedAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
        Article.countDocuments(filter),
      ]);
      return { items: docs.map(toView), total };
    } catch (e) {
      console.error("listArticles fallback", e);
    }
  }
  let items = seedViews.filter((a) => (status === "all" || a.status === status));
  if (category) items = items.filter((a) => a.category === category);
  if (slugs) items = items.filter((a) => slugs.includes(a.slug));
  if (q) { const s = q.toLowerCase(); items = items.filter((a) => (a.title + a.description + a.tags.join(" ") + a.body).toLowerCase().includes(s)); }
  return { items: items.slice((page - 1) * limit, page * limit), total: items.length };
}

export async function getArticle(slug: string, includeUnpublished = false): Promise<ArticleView | null> {
  if (dbConfigured) {
    try {
      await seedArticles();
      const d = await Article.findOne({ slug }).lean();
      if (!d) return null;
      if (d.status !== "published" && !includeUnpublished) return null;
      return toView(d);
    } catch (e) {
      console.error("getArticle fallback", e);
    }
  }
  return seedViews.find((a) => a.slug === slug) ?? null;
}

export async function relatedArticles(a: ArticleView, n = 3) {
  const { items } = await listArticles({ category: a.category, limit: n + 1 });
  const rel = items.filter((x) => x.slug !== a.slug);
  if (rel.length >= n) return rel.slice(0, n);
  const more = await listArticles({ limit: n + 3 });
  return [...rel, ...more.items.filter((x) => x.slug !== a.slug && !rel.some((r) => r.slug === x.slug))].slice(0, n);
}

export async function trackEvent(type: string, key?: string) {
  if (!dbConfigured) return;
  try {
    await connectDB();
    await AnalyticsEvent.create({ type, key });
    if (type === "article_view" && key) await Article.updateOne({ slug: key }, { $inc: { views: 1 } });
  } catch {
    /* analytics must never break a page */
  }
}

export async function getWeekOverride(week: number) {
  if (!dbConfigured) return null;
  try {
    await connectDB();
    const o = await WeekOverride.findOne({ week }).lean();
    return o ? { development: o.development as string | undefined, mother: o.mother as string | undefined, milestone: o.milestone as string | undefined } : null;
  } catch {
    return null;
  }
}
