import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; reset?: string }> }) {
  const sp = await searchParams;
  return (
    <AuthShell title="Welcome back" lead="Sign in to continue your pregnancy journey.">
      <LoginForm next={sp.next} notice={sp.reset ? "Your password was changed. Please sign in." : undefined} />
    </AuthShell>
  );
}
