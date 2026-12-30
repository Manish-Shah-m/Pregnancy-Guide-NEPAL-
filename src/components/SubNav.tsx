"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function SubNav({ items, label, dark }: { items: { href: string; label: string; exact?: boolean }[]; label: string; dark?: boolean }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className={cn("no-print border-b", dark ? "border-white/10 bg-midnight/95 text-paper" : "border-ink/10 bg-paper/60")}>
      <ul className="scrollx mx-auto flex max-w-7xl gap-1 px-3 sm:px-6">
        {items.map((i) => {
          const active = i.exact ? pathname === i.href : pathname === i.href || pathname.startsWith(i.href + "/");
          return (
            <li key={i.href} className="shrink-0">
              <Link href={i.href} aria-current={active ? "page" : undefined}
                className={cn("relative block px-3.5 py-3 text-sm font-semibold", active ? (dark ? "text-white" : "text-ink") : dark ? "text-paper/65 hover:text-white" : "text-slate hover:text-ink")}>
                {i.label}
                {active && <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-[var(--accent)]" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
