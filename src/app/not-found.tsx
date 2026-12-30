import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 font-display text-5xl">We couldn&apos;t find that page</h1>
      <p className="mt-3 text-ink-2">It may have moved. Try the article library or start from the home page.</p>
      <div className="mt-6 flex justify-center gap-3"><Link href="/" className="btn btn-ink">Home</Link><Link href="/discover/articles" className="btn btn-line">Article library</Link></div>
    </div>
  );
}
