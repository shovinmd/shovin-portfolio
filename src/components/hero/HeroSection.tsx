"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const activeRole = profile.roles[roleIndex];

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      <div className="section-container">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_1.08fr] lg:gap-12">
          {/* Left Portrait — large, open on background, upper body to shoulders */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-1 mx-auto w-full max-w-[440px] sm:max-w-[520px] lg:sticky lg:top-20 lg:mx-0 lg:-ml-6 lg:w-[108%] lg:max-w-[600px]"
          >
            {/* Ambient neon green aura directly behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[45%] left-1/2 h-[96%] w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(57,255,20,0.24)_0%,rgba(0,255,136,0.09)_44%,transparent_72%)] blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[48%] left-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(57,255,20,0.16)]"
            />

            <div className="relative aspect-[1312/1199] w-full">
              <Image
                src={profile.portrait}
                alt="Shovin Michel David — Software Developer"
                fill
                priority
                sizes="(max-width: 640px) 440px, (max-width: 1024px) 520px, 600px"
                className="object-contain object-bottom drop-shadow-[0_22px_52px_rgba(0,0,0,0.78)]"
              />
              {/* Seamless bottom fade straight into page background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-obsidian)] via-[rgba(3,5,4,0.68)] to-transparent"
              />
            </div>
          </motion.div>

          {/* Right Content */}
          <div className="order-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--neon-border)] bg-[var(--neon-soft)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--neon-primary)]"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--neon-primary)] animate-pulse-dot" />
              <span>{profile.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient-neon block sm:inline">
                {profile.name}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 flex h-9 items-center font-mono text-base font-medium text-[var(--neon-emerald)] sm:text-lg"
            >
              <span className="mr-2 text-[var(--text-muted)]">&gt;</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeRole}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  {activeRole}
                </motion.span>
              </AnimatePresence>
              <span className="ml-1 inline-block h-5 w-2 bg-[var(--neon-primary)] opacity-80 animate-pulse-dot" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {profile.summary}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--neon-primary)] px-6 py-3 text-sm font-bold text-[#030504] shadow-[var(--neon-glow)] transition hover:bg-[var(--neon-bright)] hover:shadow-[var(--neon-glow-strong)]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--neon-border)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--neon-primary)] hover:text-[var(--neon-primary)]"
              >
                Get in Touch
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href={profile.resumeUrl}
                download={profile.resumeFilename}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-3 font-mono text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--neon-border)] hover:text-[var(--neon-primary)]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume (.docx)
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <span className="font-mono text-xs tracking-wider text-[var(--text-muted)] uppercase">
                Connect:
              </span>
              {profile.socials.map((social) => {
                const Icon =
                  social.id === "github"
                    ? Github
                    : social.id === "linkedin"
                    ? Linkedin
                    : social.id === "credly"
                    ? Award
                    : social.id === "awie"
                    ? Globe
                    : Mail;
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[rgba(10,18,13,0.7)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--neon-border)] hover:text-[var(--neon-primary)]"
                    aria-label={social.label}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42 }}
          className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="neon-card rounded-2xl p-5"
            >
              <div className="font-mono text-2xl font-bold text-[var(--neon-primary)] sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {stat.label}
              </div>
              <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                {stat.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
