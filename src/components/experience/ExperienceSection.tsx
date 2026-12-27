import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow="Journey"
            title="Experience &"
            highlight="academic foundation"
            description="Hands-on studio leadership, peer-published engineering research and computer science training."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Experience Timeline */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-[var(--neon-primary)] uppercase">
              <Briefcase className="h-4 w-4" />
              Experience &amp; Research
            </div>

            <div className="relative space-y-6 border-l border-[var(--neon-border)] pl-6">
              {profile.experience.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 0.08}>
                  <div className="neon-card relative rounded-3xl p-6 sm:p-7">
                    <span className="absolute top-8 -left-[31px] h-3.5 w-3.5 rounded-full border-2 border-[#030504] bg-[var(--neon-primary)] shadow-[var(--neon-glow)]" />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[var(--neon-border)] bg-[var(--neon-soft)] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--neon-primary)] uppercase">
                        {exp.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                        <Calendar className="h-3.5 w-3.5" />
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    {exp.organizationUrl ? (
                      <a
                        href={exp.organizationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--neon-emerald)] transition hover:text-[var(--neon-primary)]"
                      >
                        <span>{exp.organization}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-[var(--neon-emerald)]">
                        {exp.organization}
                      </p>
                    )}
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {exp.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--neon-primary)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[rgba(57,255,20,0.05)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education Cards */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-[var(--neon-primary)] uppercase">
              <GraduationCap className="h-4 w-4" />
              Education
            </div>

            <div className="space-y-5">
              {profile.education.map((edu, idx) => (
                <Reveal key={edu.id} delay={idx * 0.08}>
                  <div className="neon-card rounded-3xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[var(--neon-border)] bg-[var(--neon-soft)] px-3 py-1 font-mono text-[10px] font-semibold text-[var(--neon-primary)] uppercase">
                        {edu.status}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {edu.period}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--neon-emerald)]">
                      {edu.institution}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {edu.location}
                      </span>
                      {edu.score ? (
                        <span className="rounded-md border border-[var(--neon-border)] bg-[rgba(57,255,20,0.08)] px-2 py-0.5 font-mono font-semibold text-[var(--neon-primary)]">
                          {edu.score}
                        </span>
                      ) : null}
                    </div>

                    <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                      {edu.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                        >
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
