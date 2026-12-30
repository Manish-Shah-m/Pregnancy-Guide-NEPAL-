"use server";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { Types } from "mongoose";
import { actionUser } from "@/lib/auth";
import { CommunityComment, CommunityPost, CommunityReport } from "@/lib/models";
import { rateLimit } from "@/lib/ratelimit";
import { COMMUNITY_CATEGORIES } from "@/data/community";
import { run, type State } from "./util";

const alias = (name: string) => name.trim().split(/\s+/)[0].slice(0, 20) || "Mother";

export async function createPostAction(input: { category: string; title: string; body: string }): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    if (!(await rateLimit("post", 6, 3600, String(u._id)))) return { ok: false, error: "You are posting quickly. Please try again in a little while." };
    const d = z.object({
      category: z.string().refine((c) => COMMUNITY_CATEGORIES.some((x) => x.key === c), "Choose a category."),
      title: z.string().min(5, "Add a short title (at least 5 characters).").max(160),
      body: z.string().min(10, "Write a little more so others can help.").max(4000),
    }).parse(input);
    const p = await CommunityPost.create({ ...d, userId: u._id, authorName: alias(u.name) });
    revalidatePath("/discover/community");
    return { ok: true, id: String(p._id) };
  });
}

export async function createCommentAction(postId: string, body: string): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    if (!Types.ObjectId.isValid(postId)) return { ok: false, error: "Discussion not found." };
    if (!(await rateLimit("comment", 20, 3600, String(u._id)))) return { ok: false, error: "Please slow down a little." };
    const text = z.string().min(2, "Write a reply first.").max(2000).parse(body.trim());
    const post = await CommunityPost.findOne({ _id: postId, status: "visible" });
    if (!post) return { ok: false, error: "Discussion not found." };
    await CommunityComment.create({ postId, userId: u._id, authorName: alias(u.name), body: text });
    await CommunityPost.updateOne({ _id: postId }, { $inc: { commentCount: 1 } });
    revalidatePath(`/discover/community/${postId}`);
    return { ok: true };
  });
}

export async function reportAction(targetType: "post" | "comment", targetId: string, reason: string): Promise<State> {
  return run(async () => {
    const u = await actionUser();
    if (!Types.ObjectId.isValid(targetId)) return { ok: false, error: "Content not found." };
    const text = z.string().min(3, "Tell us briefly what is wrong.").max(400).parse(reason.trim());
    if (!(await rateLimit("report", 10, 3600, String(u._id)))) return { ok: false, error: "Too many reports. Thank you, we are reviewing them." };
    let postId: Types.ObjectId | undefined;
    if (targetType === "comment") {
      const c = await CommunityComment.findById(targetId);
      if (!c) return { ok: false, error: "Content not found." };
      postId = c.postId;
    } else if (!(await CommunityPost.exists({ _id: targetId }))) return { ok: false, error: "Content not found." };
    await CommunityReport.create({ targetType, targetId, postId: postId ?? targetId, reporterId: u._id, reason: text });
    return { ok: true, message: "Thank you. A moderator will review this." };
  });
}
