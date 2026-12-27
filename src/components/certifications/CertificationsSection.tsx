import {
  Award,
  BookOpen,
  ExternalLink,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { achievements, certifications } from "@/data/achievements";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-24 sm:py-28">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow="Recognition & Credentials"
            title="Research, awards &"
            highlight="verified certifications"
            description="Peer-published research, competitive hackathon progress and cloud/AI credentials."
          />
        </Reveal>

        {/* Achievements & Publication */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {achievements.map((item, idx) => {
            const Icon =
              item.category === "Publication"
                ? BookOpen
                : item.category === "Convention"
                ? Award
                : Trophy;
            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="neon-card flex h-full flex-col rounded-3xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--neon-border)] bg-[var(--neon-soft)] text-[var(--neon-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[var(--neon-border)] bg-[var(--neon-soft)] px-3 py-1 font-mono text-[10px] font-semibold text-[var(--neon-primary)] uppercase">
                      {item.highlight}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold leading-snug text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-[var(--neon-emerald)]">
                    {item.organization}
                  </p>
                  {item.identifier ? (
                    <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                      {item.identifier}
                    </p>
                  ) : null}
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {item.date}
                    </span>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--neon-primary)] transition hover:text-[var(--neon-bright)]"
                      >
                        {item.urlLabel || "View Source"}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Certifications */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={0.1 + idx * 0.06}>
              <div className="neon-card flex h-full flex-col rounded-3xl p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2 text-[var(--neon-primary)]">
                    <ShieldCheck className="h-5 w-5 shrink-0" />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                  </div>
                  <span className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                    {cert.credentialType}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {cert.summary}
                </p>

                {cert.badges && cert.badges.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.badges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-md border border-[var(--border-subtle)] bg-[rgba(57,255,20,0.05)] px-2 py-1 font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="mt-auto pt-5">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--neon-primary)] transition hover:text-[var(--neon-bright)]"
                  >
                    Verify on Credly
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
