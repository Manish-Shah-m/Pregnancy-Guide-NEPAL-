"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Building2, FileText, Flag, Users, Baby } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminNav({ admin }: { admin: boolean }) {
  const p = usePathname();
  const items = [["/admin", "Analytics", BarChart3, true, true], ["/admin/articles", "Articles", FileText, false, true], ["/admin/weeks", "Pregnancy weeks", Baby, false, true], ["/admin/facilities", "Facilities", Building2, false, admin], ["/admin/moderation", "Moderation", Flag, false, true], ["/admin/users", "Users", Users, false, admin]] as const;
  return (
    <nav aria-label="Admin" className="scrollx flex gap-1 p-3 lg:flex-col">
      {items.filter((i) => i[4]).map(([href, label, I, exact]) => { const on = exact ? p === href : p.startsWith(href);
        return <Link key={href} href={href} aria-current={on ? "page" : undefined} className={cn("flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold", on ? "bg-white/15 text-white" : "text-paper/70 hover:bg-white/10")}><I size={16} aria-hidden />{label}</Link>; })}
    </nav>
  );
}
