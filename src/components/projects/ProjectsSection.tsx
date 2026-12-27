"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Github,
  X,
} from "lucide-react";
import { projectCategories, projects } from "@/data/projects";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    category === "All"
      ? projects
      : projects.filter((project) => project.category === category);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured"
              highlight="projects & prototypes"
              description="Real systems spanning healthcare platforms, autonomous ESP32 robotics, smart desktop hardware and urban computer vision."
            />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "rounded-full border px-4 py-2 font-mono text-xs font-medium transition-all",
                    isActive
                      ? "border-[var(--neon-primary)] bg-[var(--neon-primary)] font-bold text-[#030504] shadow-[var(--neon-glow)]"
                      : "border-[var(--border-subtle)] bg-[rgba(10,18,13,0.72)] text-[var(--text-secondary)] hover:border-[var(--neon-border)] hover:text-[var(--neon-primary)]"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="neon-card group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Visual Header */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#050b07]">
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.subtitle}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[var(--neon-border)] bg-[rgba(3,5,4,0.84)] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--neon-primary)] uppercase backdrop-blur-md">
                    {project.category}
                  </span>
                  {project.badge ? (
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[rgba(3,5,4,0.82)] px-3 py-1 font-mono text-[10px] text-[var(--text-secondary)] backdrop-blur-md">
                      {project.badge}
                    </span>
                  ) : null}
                </div>
                <span className="absolute top-4 right-4 rounded-full border border-[var(--border-subtle)] bg-[rgba(3,5,4,0.82)] px-3 py-1 font-mono text-[10px] text-[var(--text-muted)] backdrop-blur-md">
                  {project.year}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--neon-bright)]">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[var(--neon-emerald)]">
                      {project.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Inspect ${project.title} details`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] text-[var(--text-secondary)] transition hover:border-[var(--neon-primary)] hover:bg-[var(--neon-soft)] hover:text-[var(--neon-primary)]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                {/* Metrics Row */}
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[rgba(4,9,6,0.75)] px-3 py-2"
                    >
                      <div className="font-mono text-[11px] font-bold text-[var(--neon-primary)]">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-[var(--text-muted)]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[rgba(57,255,20,0.05)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 ? (
                    <span className="rounded-md border border-[var(--border-subtle)] px-2 py-1 font-mono text-[10px] text-[var(--text-muted)]">
                      +{project.technologies.length - 6}
                    </span>
                  ) : null}
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--neon-border)] bg-[var(--neon-soft)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--neon-primary)] transition hover:border-[var(--neon-primary)] hover:bg-[var(--neon-primary)] hover:text-[#030504]"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--neon-border)] hover:text-[var(--text-primary)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Repo
                  </a>
                  {project.paperUrl ? (
                    <a
                      href={project.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--neon-border)] px-3.5 py-2.5 font-mono text-xs font-medium text-[var(--neon-emerald)] transition hover:bg-[var(--neon-soft)]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Paper
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--neon-border)] px-3.5 py-2.5 font-mono text-xs font-medium text-[var(--neon-emerald)] transition hover:bg-[var(--neon-soft)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--neon-border)] bg-[#070f0a] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.04)] text-[var(--text-secondary)] transition hover:border-[var(--neon-border)] hover:text-[var(--neon-primary)]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-4 flex flex-wrap items-center gap-2 pr-12">
                <span className="rounded-full border border-[var(--neon-border)] bg-[var(--neon-soft)] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--neon-primary)] uppercase">
                  {activeProject.category}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {activeProject.status} · {activeProject.year}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="text-3xl font-bold tracking-tight text-[var(--text-primary)]"
              >
                {activeProject.title}
              </h3>
              <p className="mt-1 font-mono text-sm text-[var(--neon-emerald)]">
                {activeProject.subtitle}
              </p>

              <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)]">
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 700px"
                  className="object-cover"
                />
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[rgba(3,7,4,0.7)] p-4">
                  <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--neon-primary)] uppercase">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeProject.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[rgba(3,7,4,0.7)] p-4">
                  <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--neon-primary)] uppercase">
                    System Architecture
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeProject.architecture}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--neon-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--neon-border)] bg-[var(--neon-soft)] px-3 py-1 font-mono text-xs text-[var(--neon-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-5">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--neon-primary)] px-5 py-2.5 text-xs font-bold text-[#030504] transition hover:bg-[var(--neon-bright)]"
                >
                  <Github className="h-4 w-4" />
                  View Repository
                </a>
                {activeProject.paperUrl ? (
                  <a
                    href={activeProject.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--neon-border)] px-5 py-2.5 text-xs font-semibold text-[var(--neon-primary)] transition hover:bg-[var(--neon-soft)]"
                  >
                    <BookOpen className="h-4 w-4" />
                    Read IJIRT Paper
                  </a>
                ) : null}
                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--neon-border)] px-5 py-2.5 text-xs font-semibold text-[var(--neon-primary)] transition hover:bg-[var(--neon-soft)]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                ) : null}
              </div>

              {activeProject.relatedRepos && activeProject.relatedRepos.length > 0 ? (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Related Repos:
                  </span>
                  {activeProject.relatedRepos.map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--neon-border)] hover:text-[var(--neon-primary)]"
                    >
                      <Github className="h-3 w-3" />
                      {repo.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
