import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthShell";
import { ForgotForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Forgot password", robots: { index: false } };

export default function Page() {
  return (
    <AuthShell title="Reset your password" lead="Enter your email and we will send you a link that works for one hour.">
      <ForgotForm />
    </AuthShell>
  );
}
