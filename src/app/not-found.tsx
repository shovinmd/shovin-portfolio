import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-obsidian)] px-6">
      <div className="neon-card max-w-md rounded-3xl p-8 text-center">
        <p className="font-mono text-sm font-bold tracking-[0.2em] text-[var(--neon-primary)]">
          404 // NOT FOUND
        </p>
        <h1 className="mt-3 text-3xl font-bold text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          The route you requested does not exist in this portfolio.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--neon-primary)] px-6 py-2.5 text-sm font-bold text-[#030504] transition hover:bg-[var(--neon-bright)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
