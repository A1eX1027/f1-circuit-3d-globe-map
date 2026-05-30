"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { F1_CIRCUITS, F1Circuit, getCircuitById } from "@/data/f1Circuits";
import { IntroLanding, type IntroPhase } from "@/components/IntroLanding";
import {
  DEFAULT_LOCALE,
  HOME_COPY,
  LOCALE_STORAGE_KEY,
  normalizeLocale,
  type Locale
} from "@/lib/i18n/ui";

const GlobeComponent = dynamic(
  () => import("@/components/GlobeComponent").then((module) => module.GlobeComponent),
  { ssr: false }
);
const CircuitSidebar = dynamic(
  () => import("@/components/CircuitSidebar").then((module) => module.CircuitSidebar),
  { ssr: false }
);

export default function HomePage() {
  const mainRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [introPhase, setIntroPhase] = useState<IntroPhase>("idle");
  const [selectedCircuitId, setSelectedCircuitId] = useState<string | null>(null);
  const [selectedCircuit, setSelectedCircuit] = useState<F1Circuit | null>(null);
  const [shouldMountGlobe, setShouldMountGlobe] = useState(false);
  const copy = HOME_COPY[locale];

  useEffect(() => {
    const storedLocale = normalizeLocale(window.localStorage.getItem(LOCALE_STORAGE_KEY));
    setLocale(storedLocale);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }, [locale]);

  useEffect(() => {
    if (selectedCircuitId) {
      const circuit = getCircuitById(selectedCircuitId);
      setSelectedCircuit(circuit || null);
    } else {
      setSelectedCircuit(null);
    }
  }, [selectedCircuitId]);

  useEffect(() => {
    const main = mainRef.current;

    if (!main) {
      return;
    }

    const preventPageZoom = (event: WheelEvent) => {
      if (event.ctrlKey) {
        event.preventDefault();
      }
    };

    const preventGestureZoom = (event: Event) => {
      event.preventDefault();
    };

    main.addEventListener("wheel", preventPageZoom, { passive: false });
    main.addEventListener("gesturestart", preventGestureZoom as EventListener, {
      passive: false,
    });
    main.addEventListener("gesturechange", preventGestureZoom as EventListener, {
      passive: false,
    });

    return () => {
      main.removeEventListener("wheel", preventPageZoom);
      main.removeEventListener("gesturestart", preventGestureZoom as EventListener);
      main.removeEventListener("gesturechange", preventGestureZoom as EventListener);
    };
  }, []);

  const handleStartIntro = () => {
    setIntroPhase("launching");
    setShouldMountGlobe(true);
  };

  useEffect(() => {
    if (introPhase !== "launching") {
      return;
    }

    const timeoutId = window.setTimeout(
      () => setIntroPhase("revealed"),
      prefersReducedMotion ? 620 : 2500
    );

    return () => window.clearTimeout(timeoutId);
  }, [introPhase, prefersReducedMotion]);

  useEffect(() => {
    if (!shouldMountGlobe) {
      const timeoutId = window.setTimeout(
        () => setShouldMountGlobe(true),
        prefersReducedMotion ? 120 : 960
      );
      return () => window.clearTimeout(timeoutId);
    }
  }, [prefersReducedMotion, shouldMountGlobe]);

  const isIntroVisible = introPhase !== "revealed";

  return (
    <main ref={mainRef} className="relative h-screen overflow-hidden bg-[#02050a]">
      <motion.div
        animate={
          isIntroVisible
            ? {
                opacity: introPhase === "launching" ? 1 : 0,
                scale: 1,
                filter: "blur(0px) saturate(1)",
              }
            : {
                opacity: 1,
                scale: 1,
                filter: "blur(0px) saturate(1)",
              }
        }
        transition={
          introPhase === "launching" && !prefersReducedMotion
            ? {
                opacity: { duration: 1.26, delay: 0.8, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 0.01 },
                filter: { duration: 0.01 },
              }
            : { duration: prefersReducedMotion ? 0.3 : 0.7, ease: [0.16, 1, 0.3, 1] }
        }
        className={`${isIntroVisible ? "pointer-events-none" : "pointer-events-auto"} absolute inset-0`}
      >
        {shouldMountGlobe && (
          <GlobeComponent
            locale={locale}
            circuits={F1_CIRCUITS}
            selectedCircuitId={selectedCircuitId}
            onSelectCircuit={setSelectedCircuitId}
            presentationPhase={introPhase}
          />
        )}
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-grid-radial opacity-80" />

      <div className={`absolute z-20 flex items-center gap-2 ${isIntroVisible ? "top-8 right-4 sm:top-10 sm:right-6" : "top-4 right-4 sm:top-6 sm:right-6"}`}>
        <div className="rounded-full border border-cyan-200/12 bg-black/42 p-1 backdrop-blur-xl">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setLocale("zh")}
              className={`rounded-full px-3 py-2 text-[10px] tracking-[0.22em] transition ${
                locale === "zh"
                  ? "bg-cyan-200/14 text-cyan-50"
                  : "text-white/56 hover:text-white/82"
              }`}
              aria-label={`${copy.languageLabel} Chinese`}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-3 py-2 text-[10px] tracking-[0.22em] transition ${
                locale === "en"
                  ? "bg-cyan-200/14 text-cyan-50"
                  : "text-white/56 hover:text-white/82"
              }`}
              aria-label={`${copy.languageLabel} English`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {!isIntroVisible && !selectedCircuitId && (
        <div className="pointer-events-none absolute left-4 top-4 z-30 max-w-[18rem] rounded-2xl border border-cyan-400/10 bg-black/34 px-4 py-3 backdrop-blur-xl sm:left-6 sm:top-6">
          <div className="text-[10px] tracking-[0.24em] text-cyan-100/52">{copy.modeTitle}</div>
          <div className="mt-2 text-sm leading-6 text-white/84">
            {copy.globeDescription}
          </div>
        </div>
      )}

      {!isIntroVisible && selectedCircuitId && (
        <CircuitSidebar
          selectedCircuit={selectedCircuit}
          onClose={() => setSelectedCircuitId(null)}
        />
      )}

      <IntroLanding
        locale={locale}
        phase={introPhase}
        reducedMotion={Boolean(prefersReducedMotion)}
        target={null}
        onStart={handleStartIntro}
      />
    </main>
  );
}
