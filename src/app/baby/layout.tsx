import type { ReactNode } from "react";
import { SubNav } from "@/components/SubNav";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="area-baby">
      <SubNav label="Baby care" items={[
        { href: "/baby", label: "Overview", exact: true }, { href: "/baby/breastfeeding", label: "Breastfeeding" }, { href: "/baby/newborn-care", label: "Newborn care" },
        { href: "/baby/vaccination", label: "Vaccination" }, { href: "/baby/development", label: "Development" }, { href: "/baby/postpartum", label: "Postpartum recovery" },
      ]} />
      {children}
    </div>
  );
}
