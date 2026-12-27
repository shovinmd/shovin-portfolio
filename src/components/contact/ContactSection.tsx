"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Globe,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { profile } from "@/data/profile";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      inquiryType: "role",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("idle");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit message right now.");
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thanks for reaching out! Your message has been received and validated."
      );
      reset();
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email me directly."
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow="Get in Touch"
            title="Let's build something"
            highlight="worth shipping"
            description="Open to entry-level Software Development, Full-Stack, AI Application and IoT roles — plus exciting collaborations and research."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          {/* Contact Info Panel */}
          <Reveal delay={0.08} className="flex flex-col gap-5">
            <div className="neon-card rounded-3xl p-7">
              <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--neon-primary)] uppercase">
                Direct Channels
              </h3>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(4,9,6,0.75)] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--neon-border)] bg-[var(--neon-soft)] text-[var(--neon-primary)]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] text-[var(--text-muted)]">
                        Email
                      </div>
                      <a
                        href={`mailto:${profile.email}`}
                        className="block truncate text-sm font-medium text-[var(--text-primary)] hover:text-[var(--neon-primary)]"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--neon-border)] hover:text-[var(--neon-primary)]"
                  >
                    {copied ? (
                      <CheckCircle2 className="h-4 w-4 text-[var(--neon-primary)]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(4,9,6,0.75)] p-4 transition hover:border-[var(--neon-border)]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--neon-border)] bg-[var(--neon-soft)] text-[var(--neon-primary)]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      Phone
                    </div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      {profile.phone}
                    </div>
                  </div>
                </a>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <div className="mb-3 font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                  Profiles
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {profile.socials
                    .filter((s) => s.id !== "email")
                    .map((social) => {
                      const Icon =
                        social.id === "github"
                          ? Github
                          : social.id === "linkedin"
                          ? Linkedin
                          : social.id === "awie"
                          ? Globe
                          : Award;
                      return (
                        <a
                          key={social.id}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.02)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--neon-border)] hover:text-[var(--neon-primary)]"
                        >
                          <Icon className="h-4 w-4" />
                          <span>{social.label}</span>
                        </a>
                      );
                    })}
                </div>
              </div>

              <a
                href={profile.resumeUrl}
                download={profile.resumeFilename}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--neon-border)] bg-[var(--neon-soft)] px-4 py-3 font-mono text-xs font-semibold text-[var(--neon-primary)] transition hover:border-[var(--neon-primary)] hover:bg-[var(--neon-primary)] hover:text-[#030504]"
              >
                <Download className="h-4 w-4" />
                Download Full Resume (.docx)
              </a>
            </div>
          </Reveal>

          {/* Contact Form (React Hook Form + Zod) */}
          <Reveal delay={0.14} className="neon-card rounded-3xl p-7 sm:p-9">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    {...register("name")}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[rgba(3,6,4,0.85)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition outline-none focus:border-[var(--neon-primary)]"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[rgba(3,6,4,0.85)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition outline-none focus:border-[var(--neon-primary)]"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-type"
                    className="mb-2 block font-mono text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="contact-type"
                    {...register("inquiryType")}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[#040806] px-4 py-3 text-sm text-[var(--text-primary)] transition outline-none focus:border-[var(--neon-primary)]"
                  >
                    <option value="role">Job / Internship Role</option>
                    <option value="collaboration">Project Collaboration</option>
                    <option value="research">Research / Academic</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block font-mono text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Full-Stack / AI / IoT Opportunity"
                    {...register("subject")}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[rgba(3,6,4,0.85)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition outline-none focus:border-[var(--neon-primary)]"
                  />
                  {errors.subject ? (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.subject.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about the role, project, or idea you'd like to discuss..."
                  {...register("message")}
                  className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[rgba(3,6,4,0.85)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition outline-none focus:border-[var(--neon-primary)]"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              {status !== "idle" ? (
                <div
                  role="status"
                  className={
                    status === "success"
                      ? "flex items-start gap-2.5 rounded-xl border border-[var(--neon-border-strong)] bg-[var(--neon-soft)] px-4 py-3 text-sm text-[var(--neon-bright)]"
                      : "flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                  }
                >
                  {status === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--neon-primary)] px-6 py-3.5 text-sm font-bold text-[#030504] shadow-[var(--neon-glow)] transition hover:bg-[var(--neon-bright)] hover:shadow-[var(--neon-glow-strong)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
