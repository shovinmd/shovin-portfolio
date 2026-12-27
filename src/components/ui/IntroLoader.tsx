"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

const LOADER_DURATION_MS = 3000;

export function IntroLoader() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / LOADER_DURATION_MS) * 100));
      setProgress(pct);

      if (elapsed < LOADER_DURATION_MS) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    const timer = window.setTimeout(() => {
      setProgress(100);
      setVisible(false);
    }, LOADER_DURATION_MS);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

  const statusLabel =
    progress < 35
      ? "Initializing system..."
      : progress < 70
      ? "Loading projects & modules..."
      : progress < 95
      ? "Preparing workspace..."
      : "Ready";

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black px-6"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          {/* Ambient soft neon halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(57,255,20,0.16)_0%,transparent_70%)] blur-3xl sm:h-[440px] sm:w-[440px]"
          />

          <div className="relative flex w-full max-w-sm flex-col items-center">
            {/* Character Image Above Loading Bar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[1448/1086] w-64 sm:w-80"
            >
              <Image
                src="/images/loader.png"
                alt="Shovin Michel David coding avatar"
                fill
                priority
                sizes="(max-width: 640px) 256px, 320px"
                className="object-contain drop-shadow-[0_0_28px_rgba(57,255,20,0.28)]"
              />
            </motion.div>

            {/* Status Text + Percentage */}
            <div className="mt-4 flex w-full items-center justify-between font-mono text-xs">
              <span className="tracking-wider text-[#a8bfae] uppercase">
                {statusLabel}
              </span>
              <span className="font-bold text-[#39ff14] tabular-nums">
                {progress}%
              </span>
            </div>

            {/* Neon Green Loading Status Bar */}
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full border border-[rgba(57,255,20,0.28)] bg-[#0a120d] p-[2px]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1d7a10] via-[#39ff14] to-[#00ff88] shadow-[0_0_16px_rgba(57,255,20,0.75)] transition-[width] duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-3 font-mono text-[10px] tracking-[0.22em] text-[#6c8573] uppercase">
              SHOVIN.DEV // AWIE STUDIO
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
