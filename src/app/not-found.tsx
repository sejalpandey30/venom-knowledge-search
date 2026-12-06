import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded-xl border border-line bg-surface p-8 text-center">
      <h1 className="m-0 text-xl font-bold text-ink">Page or Species Not Found</h1>
      <p className="mt-2 text-sm text-mute">
        The requested venom profile or route does not exist in the curated database.
      </p>
      <Link
        href="/"
        className="mt-4 inline-flex items-center rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-accent-ink hover:opacity-90"
      >
        Return to Search
      </Link>
    </div>
  );
}
