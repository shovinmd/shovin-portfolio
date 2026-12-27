"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

const LOADER_DURATION_MS = 3000;

export function IntroLoader() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, LOADER_DURATION_MS);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          role="status"
          aria-label="Loading portfolio"
        >
          <video
            src="/videos/loading.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-contain sm:object-cover"
          />

          {/* Subtle progress bar along the bottom (3s) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[rgba(57,255,20,0.16)]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: LOADER_DURATION_MS / 1000, ease: "linear" }}
              className="h-full origin-left bg-gradient-to-r from-[#1d7a10] via-[#39ff14] to-[#00ff88] shadow-[0_0_14px_rgba(57,255,20,0.65)]"
            />
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute right-6 bottom-6 rounded-full border border-[rgba(57,255,20,0.35)] bg-black/65 px-4 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#39ff14] uppercase backdrop-blur-md transition hover:border-[#39ff14] hover:bg-[#39ff14] hover:text-black"
          >
            Skip
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
