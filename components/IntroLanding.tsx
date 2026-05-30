"use client";

import { motion } from "framer-motion";
import { INTRO_COPY } from "@/lib/i18n/ui";
import type { Locale } from "@/lib/i18n/ui";

export type IntroPhase = "idle" | "launching" | "revealed";

interface IntroLandingProps {
  phase: IntroPhase;
  onStart: () => void;
  reducedMotion: boolean;
  locale?: Locale;
}

export function IntroLanding({ phase, onStart, reducedMotion, locale = "zh" }: IntroLandingProps) {
  const isVisible = phase !== "revealed";
  const copy = INTRO_COPY[locale];

  if (!isVisible) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{
        opacity: phase === "launching" ? 0 : 1,
      }}
      transition={{
        duration: reducedMotion ? 0.3 : 1.2,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="pointer-events-auto absolute inset-0 z-50 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_18%,rgba(42,255,184,0.12),transparent_32%),linear-gradient(180deg,rgba(3,7,12,0.96),rgba(2,5,10,1))]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(42,255,184,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(42,255,184,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-40" />
      
      <div className="relative z-10 max-w-3xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <p className="mb-4 text-[10px] font-mono tracking-[0.3em] text-cyan-400/80 uppercase">
            {copy.badge}
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="font-display text-5xl font-bold tracking-tight text-white sm:text-7xl md:text-8xl"
        >
          <span className="text-white">F1</span>
          <span className="mx-2 text-cyan-400">·</span>
          <span className="text-cyan-100">Circuits</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          className="mt-6 text-sm font-mono leading-relaxed text-white/70 sm:text-base"
        >
          {locale === "zh" 
            ? "探索定义一级方程式赛车传奇的赛道。从摩纳哥到铃鹿，发现创造历史的赛道。"
            : "Explore the legendary circuits that define Formula One racing. From Monaco to Suzuka, discover the tracks where history is made."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.9 }}
          className="mt-10"
        >
          <button
            onClick={onStart}
            className="group relative inline-flex items-center gap-3 rounded-full border border-cyan-400/30 bg-cyan-400/5 px-8 py-4 text-sm font-mono tracking-[0.2em] text-cyan-100 transition-all hover:border-cyan-400/60 hover:bg-cyan-400/10"
          >
            <span className="relative z-10">{copy.cta}</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 text-cyan-400"
            >
              →
            </motion.span>
            <div className="absolute inset-0 -z-10 rounded-full bg-cyan-400/0 transition-colors group-hover:bg-cyan-400/10" />
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 2, delay: 1.2 }}
        className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="h-12 w-[1px] bg-gradient-to-b from-transparent via-cyan-400/60 to-transparent" />
          <span className="text-[9px] font-mono tracking-[0.3em] text-cyan-400/60 uppercase">
            {locale === "zh" ? "进入" : "Enter"}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
