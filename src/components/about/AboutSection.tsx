import { Code2, Cpu, Globe2, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  {
    icon: Code2,
    title: "Full-Stack Systems",
    description:
      "End-to-end web and mobile products built with Next.js, Flutter, Node.js, Express, MongoDB Atlas and Firebase.",
  },
  {
    icon: Sparkles,
    title: "Applied AI & Vision",
    description:
      "Gemini API assistants, Whisper STT/TTS voice pipelines, YOLO & OpenCV detection and Vertex AI prompt engineering.",
  },
  {
    icon: Cpu,
    title: "Connected IoT Hardware",
    description:
      "Multi-node ESP32 prototypes communicating over ESP-NOW, UART and WebSockets with sensors, OLEDs and cloud sync.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Engineering across"
            highlight="software, AI & hardware"
            description="From cloud REST APIs to ESP32 robots, I turn multidisciplinary ideas into working prototypes."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Narrative */}
          <Reveal delay={0.08} className="neon-card rounded-3xl p-7 sm:p-9">
            <div className="space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
              {profile.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 border-t border-[var(--border-subtle)] pt-7 sm:grid-cols-3">
              {pillars.map(({ icon: Icon, title, description }) => (
                <div key={title} className="space-y-2">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--neon-border)] bg-[var(--neon-soft)] text-[var(--neon-primary)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Quick Facts Card */}
          <Reveal delay={0.14} className="flex flex-col gap-5">
            <div className="neon-card rounded-3xl p-7">
              <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--neon-primary)] uppercase">
                Profile Snapshot
              </h3>
              <dl className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--neon-primary)]" />
                  <div>
                    <dt className="text-xs text-[var(--text-muted)]">Location</dt>
                    <dd className="text-sm font-medium text-[var(--text-primary)]">
                      {profile.location}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[var(--neon-primary)]" />
                  <div>
                    <dt className="text-xs text-[var(--text-muted)]">
                      Current Program
                    </dt>
                    <dd className="text-sm font-medium text-[var(--text-primary)]">
                      MCA · Manakula Vinayagar Institute of Technology (MVIT)
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[var(--neon-primary)]" />
                  <div>
                    <dt className="text-xs text-[var(--text-muted)]">Studio</dt>
                    <dd className="text-sm font-medium text-[var(--text-primary)]">
                      Founder &amp; Developer ·{" "}
                      <a
                        href="https://awie.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--neon-emerald)] underline decoration-[var(--neon-border)] underline-offset-4 transition hover:text-[var(--neon-primary)]"
                      >
                        AWIE Technology Studio
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="neon-card rounded-3xl p-7">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-[var(--neon-primary)] uppercase">
                <Globe2 className="h-3.5 w-3.5" />
                Languages
              </div>
              <ul className="mt-4 space-y-3">
                {profile.languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[rgba(4,9,6,0.7)] px-4 py-2.5"
                  >
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {lang.name}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
