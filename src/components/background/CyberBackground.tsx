"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function CyberBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbOneRef = useRef<HTMLDivElement>(null);
  const orbTwoRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      if (orbOneRef.current) {
        gsap.to(orbOneRef.current, {
          yPercent: 28,
          xPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.4,
          },
        });
      }

      if (orbTwoRef.current) {
        gsap.to(orbTwoRef.current, {
          yPercent: -22,
          xPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.6,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--bg-obsidian)]"
    >
      {/* Subtle architectural cyber grid */}
      <div className="cyber-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />

      {/* Parallax neon green ambient orbs */}
      <div
        ref={orbOneRef}
        className="absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(57,255,20,0.16)_0%,rgba(57,255,20,0.04)_40%,transparent_72%)] blur-2xl"
      />
      <div
        ref={orbTwoRef}
        className="absolute top-[35%] -right-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(0,255,136,0.13)_0%,rgba(0,255,136,0.03)_42%,transparent_72%)] blur-3xl"
      />
      <div className="absolute -bottom-56 left-1/3 h-[30rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(57,255,20,0.09)_0%,transparent_70%)] blur-3xl" />

      {/* Ultra-subtle moving scanline */}
      {!prefersReducedMotion && (
        <div className="animate-scanline absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(57,255,20,0.22)] to-transparent" />
      )}
    </div>
  );
}
