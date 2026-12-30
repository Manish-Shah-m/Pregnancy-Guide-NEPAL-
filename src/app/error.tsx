"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl">Something went wrong</h1>
      <p className="mt-3 text-ink-2">We could not load this page. Your information is safe. Please try again.</p>
      <p className="mt-2 text-sm font-semibold">Emergency? Call 102 or go to the nearest hospital.</p>
      <div className="mt-6 flex justify-center gap-3"><button onClick={reset} className="btn btn-ink">Try again</button><Link href="/" className="btn btn-line">Home</Link></div>
    </div>
  );
}
