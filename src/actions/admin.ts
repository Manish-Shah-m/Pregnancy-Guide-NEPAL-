"use server";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { Types } from "mongoose";
import { actionUser } from "@/lib/auth";
import { Article, AuditLog, CommunityComment, CommunityPost, CommunityReport, Facility, User, WeekOverride } from "@/lib/models";
import { seedArticles } from "@/lib/content";
import { slugify } from "@/lib/utils";
import { CATEGORIES } from "@/data/articles";
import { FACILITY_TYPES, PROVINCES } from "@/lib/nepal";
import { inNepal } from "@/lib/geo";
import { run, type State } from "./util";

const STAFF = ["admin", "editor"] as const;
const log = (actorId: unknown, action: string, target: string, meta?: unknown) => AuditLog.create({ actorId, action, target, meta }).catch(() => undefined);

const articleSchema = z.object({
  originalSlug: z.string().optional(),
  title: z.string().min(5, "Title is too short.").max(200),
  slug: z.string().optional(),
  description: z.string().min(10, "Add a short description.").max(400),
  category: z.string().refine((c) => (CATEGORIES as readonly string[]).includes(c), "Choose a category."),
  tags: z.string().optional(),
  body: z.string().min(50, "The article body is too short."),
  author: z.string().max(120).optional(),
  reviewer: z.string().max(120).optional(),
  reviewStatus: z.enum(["pending", "reviewed"]),
  reviewedAt: z.string().optional(),
  status: z.enum(["draft", "published", "archived"]),
  image: z.string().optional(),
  references: z.string().optional(),
});

export async function saveArticleAction(input: z.input<typeof articleSchema>): Promise<State> {
  return run(async () => {
    const u = await actionUser([...STAFF]);
    const d = articleSchema.parse(input);
    const slug = slugify(d.slug || d.title);
    if (!slug) return { ok: false, error: "Could not make a URL from that title." };
    const references = (d.references ?? "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const [title, org, url] = l.split("|").map((s) => s.trim()); return { title, org: org || "", url: url || "" }; });
    if (references.some((r) => !r.title || !/^https?:\/\//.test(r.url))) return { ok: false, error: "Each reference must be 'Title | Organisation | https://link'." };
    const doc = {
      slug, title: d.title, description: d.description, category: d.category, tags: (d.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean), body: d.body,
      author: d.author || "Pregnancy Guide Nepal editorial team", reviewer: d.reviewer || undefined, reviewStatus: d.reviewStatus,
      reviewedAt: d.reviewedAt ? new Date(d.reviewedAt) : undefined, status: d.status, image: d.image || undefined, references,
    };
    if (d.reviewStatus === "reviewed" && !d.reviewer) return { ok: false, error: "Add the reviewer's name before marking an article as clinically reviewed." };
    if (d.status === "published" && references.length === 0) return { ok: false, error: "Published articles need at least one reference." };
    const existing = d.originalSlug ? await Article.findOne({ slug: d.originalSlug }) : null;
    if (!existing && (await Article.exists({ slug }))) return { ok: false, error: "An article with this URL already exists." };
    if (existing) {
      Object.assign(existing, doc);
      if (doc.status === "published" && !existing.publishedAt) existing.publishedAt = new Date();
      await existing.save();
    } else await Article.create({ ...doc, publishedAt: doc.status === "published" ? new Date() : undefined });
    await log(u._id, existing ? "article.update" : "article.create", slug);
    revalidatePath("/discover/articles"); revalidatePath(`/discover/articles/${slug}`); revalidatePath("/admin/articles");
    return { ok: true, id: slug };
  });
}

export async function setArticleStatusAction(slug: string, status: "draft" | "published" | "archived"): Promise<State> {
  return run(async () => {
    const u = await actionUser([...STAFF]);
    const a = await Article.findOne({ slug });
    if (!a) return { ok: false, error: "Not found." };
    if (status === "published" && !(a.references?.length)) return { ok: false, error: "Add references before publishing." };
    a.status = status; if (status === "published" && !a.publishedAt) a.publishedAt = new Date();
    await a.save(); await log(u._id, "article.status", slug, { status });
    revalidatePath("/admin/articles"); revalidatePath("/discover/articles");
  });
}

export async function seedContentAction(): Promise<State> {
  return run(async () => {
    const u = await actionUser(["admin"]);
    const n = await seedArticles(true);
    await log(u._id, "content.seed", "articles", { added: n });
    revalidatePath("/admin/articles");
    return { ok: true, message: `${n} starter article(s) added. Existing articles were left untouched.` };
  });
}

export async function saveWeekAction(input: { week: number; development?: string; mother?: string; milestone?: string }): Promise<State> {
  return run(async () => {
    const u = await actionUser([...STAFF]);
    const d = z.object({ week: z.number().int().min(1).max(40), development: z.string().max(1200).optional(), mother: z.string().max(1200).optional(), milestone: z.string().max(200).optional() }).parse(input);
    await WeekOverride.updateOne({ week: d.week }, { $set: { development: d.development || undefined, mother: d.mother || undefined, milestone: d.milestone || undefined, updatedBy: u._id } }, { upsert: true });
    await log(u._id, "week.update", String(d.week));
    revalidatePath(`/pregnancy/week/${d.week}`);
    return { ok: true, message: `Week ${d.week} saved.` };
  });
}

const facilitySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3).max(200),
  type: z.string().refine((t) => t in FACILITY_TYPES, "Choose a type."),
  province: z.string().refine((p) => p in PROVINCES, "Choose a province."),
  district: z.string().min(2),
  address: z.string().max(300).optional(),
  phone: z.string().max(40).optional(),
  website: z.string().max(300).optional(),
  services: z.array(z.string()).max(20),
  lat: z.number(), lon: z.number(),
  verified: z.boolean(),
});

export async function saveFacilityAction(input: z.input<typeof facilitySchema>): Promise<State> {
  return run(async () => {
    const u = await actionUser(["admin"]);
    const d = facilitySchema.parse(input);
    if (!inNepal(d.lat, d.lon)) return { ok: false, error: "Those coordinates are outside Nepal." };
    if (!PROVINCES[d.province].districts.includes(d.district)) return { ok: false, error: "District does not belong to that province." };
    if (d.website && !/^https?:\/\//.test(d.website)) return { ok: false, error: "Website must start with http:// or https://" };
    const doc = { name: d.name, type: d.type, province: d.province, district: d.district, address: d.address, phone: d.phone, website: d.website || undefined, services: d.services, location: { type: "Point", coordinates: [d.lon, d.lat] }, verified: d.verified, verifiedAt: d.verified ? new Date() : undefined, verifiedBy: d.verified ? u._id : undefined };
    if (d.id && Types.ObjectId.isValid(d.id)) await Facility.updateOne({ _id: d.id }, { $set: doc });
    else await Facility.create(doc);
    await log(u._id, d.id ? "facility.update" : "facility.create", d.name);
    revalidatePath("/admin/facilities");
    return { ok: true };
  });
}

export async function facilityStatusAction(id: string, patch: { verified?: boolean; status?: "active" | "archived" }): Promise<State> {
  return run(async () => {
    const u = await actionUser(["admin"]);
    if (!Types.ObjectId.isValid(id)) return { ok: false, error: "Not found." };
    const set: Record<string, unknown> = { ...patch };
    if (patch.verified !== undefined) { set.verifiedAt = patch.verified ? new Date() : undefined; set.verifiedBy = patch.verified ? u._id : undefined; }
    await Facility.updateOne({ _id: id }, { $set: set });
    await log(u._id, "facility.status", id, patch);
    revalidatePath("/admin/facilities");
  });
}

export async function setUserAction(id: string, patch: { role?: "user" | "editor" | "admin"; status?: "active" | "suspended" }): Promise<State> {
  return run(async () => {
    const u = await actionUser(["admin"]);
    if (!Types.ObjectId.isValid(id)) return { ok: false, error: "Not found." };
    if (String(u._id) === id) return { ok: false, error: "You cannot change your own role or status." };
    const p = z.object({ role: z.enum(["user", "editor", "admin"]).optional(), status: z.enum(["active", "suspended"]).optional() }).parse(patch);
    await User.updateOne({ _id: id }, { $set: p });
    await log(u._id, "user.update", id, p);
    revalidatePath("/admin/users");
  });
}

export async function moderateAction(kind: "post" | "comment", id: string, hide: boolean): Promise<State> {
  return run(async () => {
    const u = await actionUser([...STAFF]);
    if (!Types.ObjectId.isValid(id)) return { ok: false, error: "Not found." };
    const status = hide ? "hidden" : "visible";
    if (kind === "post") await CommunityPost.updateOne({ _id: id }, { status }); else await CommunityComment.updateOne({ _id: id }, { status });
    await log(u._id, `community.${kind}.${status}`, id);
    revalidatePath("/admin/moderation"); revalidatePath("/discover/community");
  });
}

export async function resolveReportAction(id: string, outcome: "resolved" | "dismissed"): Promise<State> {
  return run(async () => {
    const u = await actionUser([...STAFF]);
    if (!Types.ObjectId.isValid(id)) return { ok: false, error: "Not found." };
    await CommunityReport.updateOne({ _id: id }, { status: outcome, resolvedBy: u._id });
    await log(u._id, `report.${outcome}`, id);
    revalidatePath("/admin/moderation");
  });
}
