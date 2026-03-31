import Link from "next/link";

export default function NotFound() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-32 text-center">
      <p className="text-5xl mb-6">🗺️</p>
      <h1 className="font-serif text-2xl text-foreground mb-4">
        You&apos;ve wandered off the map.
      </h1>
      <Link
        href="/"
        className="text-sm text-muted hover:text-accent transition-colors"
      >
        ← Back to the start
      </Link>
    </main>
  );
}
