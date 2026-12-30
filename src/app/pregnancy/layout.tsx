import type { ReactNode } from "react";
import { SubNav } from "@/components/SubNav";
import { getT } from "@/lib/i18n-server";

export default async function Layout({ children }: { children: ReactNode }) {
  const { t } = await getT();
  return (
    <div className="area-pregnancy">
      <SubNav label="Pregnancy" items={[{ href: "/my-pregnancy", label: "My dashboard", exact: true }, { href: "/pregnancy", label: "Week by week", exact: true }, { href: "/pregnancy/week/1", label: "All weeks" }, { href: "/health/safety", label: t("safety.title") }]} />
      {children}
    </div>
  );
}
