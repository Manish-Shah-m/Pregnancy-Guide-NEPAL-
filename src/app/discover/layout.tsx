import type { ReactNode } from "react";
import { SubNav } from "@/components/SubNav";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="area-discover">
      <SubNav label="Discover" items={[{ href: "/discover", label: "Overview", exact: true }, { href: "/discover/articles", label: "Article library" }, { href: "/discover/find-care", label: "Find care" }, { href: "/discover/community", label: "Community" }]} />
      {children}
    </div>
  );
}
