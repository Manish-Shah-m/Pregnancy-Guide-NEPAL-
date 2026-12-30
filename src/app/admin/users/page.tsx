import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models";
import { UserRow } from "@/components/AdminClient";
import { ser } from "@/lib/utils";

export const metadata = { title: "Users" };
type U = { _id: string; name: string; email: string; role: string; status: string; persona: string; createdAt: string; lastActiveAt?: string; emailVerifiedAt?: string };

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  const me = await requireRole(["admin"], "/admin/users");
  const { q, page } = await searchParams; const p = Math.max(1, Number(page) || 1);
  await connectDB();
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const f = q ? { $or: [{ email: new RegExp(esc(q.slice(0, 60)), "i") }, { name: new RegExp(esc(q.slice(0, 60)), "i") }] } : {};
  // Account fields only: no pregnancy, diary or mood data is ever queried here.
  const [docs, total] = await Promise.all([User.find(f).sort({ createdAt: -1 }).skip((p - 1) * 25).limit(25).select("name email role status persona createdAt lastActiveAt emailVerifiedAt").lean(), User.countDocuments(f)]);
  const users = ser(docs) as U[];
  return (
    <div>
      <h1 className="font-display text-4xl">Users <span className="text-lg text-slate num">({total})</span></h1>
      <form className="mt-4 flex max-w-md gap-2" role="search"><label className="sr-only" htmlFor="uq">Search users</label><input id="uq" name="q" defaultValue={q} placeholder="Name or email" className="field" /><button className="btn btn-ink">Search</button></form>
      <div className="scrollx mt-6 rounded-2xl bg-white"><table className="w-full min-w-[720px] text-left"><thead className="text-xs uppercase tracking-wider text-slate"><tr><th className="p-3">User</th><th className="p-3">Type</th><th className="p-3">Role</th><th className="p-3">Joined</th><th className="p-3">Account</th></tr></thead>
        <tbody>{users.map((u) => <UserRow key={u._id} self={u._id === me._id} u={{ id: u._id, name: u.name, email: u.email, role: u.role, status: u.status, persona: u.persona, createdAt: u.createdAt, lastActiveAt: u.lastActiveAt, verified: Boolean(u.emailVerifiedAt) }} />)}</tbody></table></div>
      {total > 25 && <div className="mt-4 flex gap-3 text-sm font-semibold">{p > 1 && <a className="underline" href={`?page=${p - 1}${q ? `&q=${q}` : ""}`}>Previous</a>}{p * 25 < total && <a className="underline" href={`?page=${p + 1}${q ? `&q=${q}` : ""}`}>Next</a>}</div>}
    </div>
  );
}
