import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { RegisterForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Create your account", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const sp = await searchParams;
  return (
    <AuthShell title="Begin your journey" lead="We only ask for what we need. You can add your pregnancy details in the next step.">
      <RegisterForm next={sp.next} />
    </AuthShell>
  );
}
