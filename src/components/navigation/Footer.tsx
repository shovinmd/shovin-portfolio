import { ArrowUp, Github, Linkedin, Mail, Terminal } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[rgba(3,5,4,0.92)] py-10">
      <div className="section-container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--neon-border)] bg-[var(--neon-soft)] text-[var(--neon-primary)]">
            <Terminal className="h-4 w-4" />
          </span>
          <div>
            <div className="text-sm font-bold text-[var(--text-primary)]">
              {profile.name}
            </div>
            <div className="font-mono text-[11px] text-[var(--text-muted)]">
              © {year} · Built with Next.js, TypeScript &amp; Tailwind CSS
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/shovinmd"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--neon-border)] hover:text-[var(--neon-primary)]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://linkedin.com/in/shovin-michel-david/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--neon-border)] hover:text-[var(--neon-primary)]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--neon-border)] hover:text-[var(--neon-primary)]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--neon-border)] bg-[var(--neon-soft)] text-[var(--neon-primary)] transition hover:bg-[var(--neon-primary)] hover:text-[#030504]"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
