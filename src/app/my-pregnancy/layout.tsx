import type { ReactNode } from "react";
import { requireUser } from "@/lib/auth";
import { SubNav } from "@/components/SubNav";
import { getT } from "@/lib/i18n-server";

export const metadata = { robots: { index: false } };

export default async function Layout({ children }: { children: ReactNode }) {
  await requireUser("/my-pregnancy");
  const { t } = await getT();
  return (
    <div className="area-pregnancy">
      <SubNav label="My pregnancy" items={[{ href: "/my-pregnancy", label: "My dashboard", exact: true }, { href: "/pregnancy", label: "Week by week" }, { href: "/my-pregnancy/setup", label: "Pregnancy details" }, { href: "/health/safety", label: t("safety.title") }]} />
      {children}
    </div>
  );
}
