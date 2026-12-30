import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { getLang } from "@/lib/i18n-server";
import { getSessionLite } from "@/lib/auth";
import { I18nProvider } from "@/components/I18nProvider";
import { MobileTabs, PwaSupport, SiteHeader } from "@/components/Chrome";
import { Footer } from "@/components/Footer";
import { APP_URL } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: { default: "Pregnancy Guide Nepal — week-by-week pregnancy, nutrition & baby care", template: "%s · Pregnancy Guide Nepal" },
  description: "A maternal health companion for mothers in Nepal: pregnancy week by week, Nepali nutrition, warning signs, appointments, a private wellness diary, baby care, vaccination and a Nepal healthcare finder.",
  applicationName: "Pregnancy Guide Nepal",
  manifest: "/manifest.webmanifest",
  openGraph: { type: "website", siteName: "Pregnancy Guide Nepal", title: "Pregnancy Guide Nepal", description: "Every mother deserves the right guidance, care and support at every stage of motherhood.", locale: "en_NP", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg", apple: "/icons/icon-192.png" },
};
export const viewport: Viewport = { themeColor: "#0b1330", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [lang, session] = await Promise.all([getLang(), getSessionLite()]);
  return (
    <html lang={lang}>
      <body suppressHydrationWarning>
        <I18nProvider lang={lang}>
          <a href="#main" className="sr-only z-[60] rounded bg-ink px-4 py-2 text-bone focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
          <SiteHeader session={session ? { name: session.name, role: session.role } : null} />
          <main id="main" className="min-h-[70vh] pb-16 lg:pb-0">{children}</main>
          <Footer />
          <MobileTabs />
          <PwaSupport />
        </I18nProvider>
      </body>
    </html>
  );
}
