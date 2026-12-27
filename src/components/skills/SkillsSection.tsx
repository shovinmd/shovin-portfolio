"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Server,
} from "lucide-react";
import { skillCategories, skillFilterTabs } from "@/data/skills";
import type { SkillCategoryId } from "@/types/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const categoryIcons = {
  languages: Code2,
  frontend: Layers,
  backend: Server,
  cloud: Cloud,
  ai: BrainCircuit,
  iot: Cpu,
};

export function SkillsSection() {
  const [selected, setSelected] = useState<SkillCategoryId>("all");

  const visibleCategories =
    selected === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selected);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Arsenal"
            title="Tools & technologies"
            highlight="I build with"
            description="A versatile engineering stack spanning languages, modern web/mobile frameworks, cloud APIs, multimodal AI and embedded systems."
          />
        </Reveal>

        {/* Interactive Filter Tabs */}
        <Reveal delay={0.08} className="mt-10 flex flex-wrap gap-2">
          {skillFilterTabs.map((tab) => {
            const active = selected === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelected(tab.id)}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-xs font-medium transition-all",
                  active
                    ? "border-[var(--neon-primary)] bg-[var(--neon-primary)] font-bold text-[#030504] shadow-[var(--neon-glow)]"
                    : "border-[var(--border-subtle)] bg-[rgba(10,18,13,0.7)] text-[var(--text-secondary)] hover:border-[var(--neon-border)] hover:text-[var(--neon-primary)]"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </Reveal>

        {/* Skill Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id];
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="neon-card flex flex-col rounded-3xl p-6"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--neon-border)] bg-[var(--neon-soft)] text-[var(--neon-primary)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-[var(--text-primary)]">
                          {skill.name}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--neon-emerald)]">
                          {skill.tag}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.06)]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-[#1d7a10] via-[#39ff14] to-[#00ff88]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
