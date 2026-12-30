import Link from "next/link";
import { WifiOff } from "lucide-react";

export const metadata = { title: "Offline", robots: { index: false } };

export default function Page() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <WifiOff className="mx-auto text-slate" size={40} aria-hidden />
      <h1 className="mt-4 font-display text-4xl">You are offline</h1>
      <p className="mt-3 text-ink-2">This page has not been saved on your device yet. Public guides you have already opened remain available. Your diary and pregnancy details are never stored for offline use, to keep them private.</p>
      <p className="mt-4 font-semibold">Emergency? Call 102 (ambulance).</p>
      <Link href="/" className="btn btn-ink mt-6">Go to home</Link>
    </div>
  );
}
