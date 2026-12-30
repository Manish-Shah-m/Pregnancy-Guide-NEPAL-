import type { ReactNode } from "react";
import { SubNav } from "@/components/SubNav";
import { getT } from "@/lib/i18n-server";

export default async function Layout({ children }: { children: ReactNode }) {
  const { t } = await getT();
  return (
    <div className="area-health">
      <SubNav label="Health and wellness" items={[
        { href: "/health", label: "Overview", exact: true },
        { href: "/health/nutrition", label: "Nutrition" },
        { href: "/health/safety", label: t("safety.title") },
        { href: "/health/appointments", label: "Appointments" },
        { href: "/health/wellness", label: "Mental wellness" },
      ]} />
      {children}
    </div>
  );
}
