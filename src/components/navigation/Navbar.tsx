"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Terminal, X } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[var(--neon-border)] bg-[rgba(3,5,4,0.86)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="section-container flex h-[74px] items-center justify-between gap-4">
        <Link
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--text-primary)]"
          aria-label="Shovin Michel David — Back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--neon-border)] bg-[var(--neon-soft)] text-[var(--neon-primary)] transition group-hover:shadow-[var(--neon-glow)]">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold">
              SHOVIN<span className="text-[var(--neon-primary)]">.DEV</span>
            </span>
            <span className="mt-0.5 font-mono text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
              AWIE Studio
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[var(--neon-soft)] text-[var(--neon-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFilename}
            className="hidden items-center gap-2 rounded-full border border-[var(--neon-border)] bg-[var(--neon-soft)] px-4 py-2 font-mono text-xs font-semibold text-[var(--neon-primary)] transition hover:border-[var(--neon-primary)] hover:bg-[var(--neon-primary)] hover:text-[#030504] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[var(--neon-border)] lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-b border-[var(--neon-border)] bg-[rgba(4,8,6,0.97)] backdrop-blur-xl lg:hidden"
          >
            <div className="section-container flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-medium transition",
                    activeId === item.href
                      ? "bg-[var(--neon-soft)] text-[var(--neon-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={profile.resumeUrl}
                download={profile.resumeFilename}
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--neon-border)] bg-[var(--neon-soft)] px-4 py-3 font-mono text-xs font-semibold text-[var(--neon-primary)]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
