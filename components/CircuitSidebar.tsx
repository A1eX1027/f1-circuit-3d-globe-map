"use client";

import { motion, AnimatePresence } from "framer-motion";
import { F1Circuit } from "@/data/f1Circuits";
import { SIDEBAR_COPY } from "@/lib/i18n/ui";
import { useState, useEffect } from "react";
import { LOCALE_STORAGE_KEY, normalizeLocale, type Locale } from "@/lib/i18n/ui";

interface CircuitSidebarProps {
  selectedCircuit: F1Circuit | null;
  onClose: () => void;
}

export function CircuitSidebar({ selectedCircuit, onClose }: CircuitSidebarProps) {
  const [locale, setLocale] = useState<Locale>("zh");
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  useEffect(() => {
    const storedLocale = normalizeLocale(window.localStorage.getItem(LOCALE_STORAGE_KEY));
    setLocale(storedLocale);
  }, []);

  useEffect(() => {
    setImageError(false);
    setImageLoading(true);
  }, [selectedCircuit]);

  if (!selectedCircuit) return null;

  const copy = SIDEBAR_COPY[locale];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="pointer-events-auto absolute right-0 top-0 z-40 h-full w-full max-w-md border-l border-cyan-400/10 bg-black/60 backdrop-blur-2xl sm:w-96"
      >
        <div className="relative h-full overflow-y-auto">
          <div className="p-6">
            <div className="mb-8 flex items-start justify-between">
              <div>
                <p className="mb-2 text-[10px] font-mono tracking-[0.3em] uppercase text-cyan-400/60">
                  {selectedCircuit.country}
                </p>
                <h2 className="font-display text-2xl font-bold text-white">
                  {selectedCircuit.name}
                </h2>
                <p className="mt-1 text-sm font-mono text-white/60">
                  {selectedCircuit.city}
                </p>
              </div>
              <button
                onClick={onClose}
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-100 hover:border-cyan-400/40 hover:bg-cyan-400/10"
              >
                <span className="text-lg leading-none">×</span>
              </button>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-[10px] font-mono tracking-[0.25em] uppercase text-cyan-400/60">
                  {locale === "zh" ? "赛道地图" : "Circuit Map"}
                </h3>
                
                <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/5 overflow-hidden p-4">
                  {selectedCircuit.circuitMap ? (
                    <img
                      src={selectedCircuit.circuitMap}
                      alt={`${locale === "zh" ? selectedCircuit.name : selectedCircuit.nameEn} circuit map`}
                      className="w-full h-auto object-contain"
                    />
                  ) : (
                    <div className="flex items-center justify-center py-10 text-white/40 text-sm font-mono">
                      {locale === "zh" ? "暂无赛道地图" : "No circuit map available"}
                    </div>
                  )}
                </div>

                <h3 className="text-[10px] font-mono tracking-[0.25em] uppercase text-cyan-400/60">
                  {locale === "zh" ? "赛道详情" : "Circuit Details"}
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4">
                    <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/50">
                      {copy.length}
                    </p>
                    <p className="mt-2 font-display text-xl text-white">
                      {selectedCircuit.length}
                      <span className="ml-1 text-xs font-mono text-white/50">km</span>
                    </p>
                  </div>
                  <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4">
                    <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/50">
                      {copy.laps}
                    </p>
                    <p className="mt-2 font-display text-xl text-white">
                      {selectedCircuit.laps}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4">
                    <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/50">
                      {locale === "zh" ? "弯道数量" : "Turns"}
                    </p>
                    <p className="mt-2 font-display text-xl text-white">
                      {selectedCircuit.turns}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4">
                    <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/50">
                      {locale === "zh" ? "比赛总距离" : "Race Distance"}
                    </p>
                    <p className="mt-2 font-display text-xl text-white">
                      {selectedCircuit.raceDistance}
                      <span className="ml-1 text-xs font-mono text-white/50">km</span>
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4">
                  <p className="mb-2 text-[10px] font-mono tracking-[0.2em] uppercase text-white/50">
                    {copy.firstGrandPrix}
                  </p>
                  <p className="font-display text-2xl text-white">
                    {selectedCircuit.firstGrandPrix}
                  </p>
                </div>

                <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4">
                  <p className="mb-3 text-[10px] font-mono tracking-[0.2em] uppercase text-white/50">
                    {copy.lapRecord}
                  </p>
                  <div className="space-y-2">
                    <p className="font-display text-3xl text-cyan-300">
                      {selectedCircuit.lapRecord.time}
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-mono text-white/70">
                        {selectedCircuit.lapRecord.driver}
                      </span>
                      <span className="text-cyan-400/40">•</span>
                      <span className="font-mono text-white/50">
                        {selectedCircuit.lapRecord.year}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4">
                  <p className="mb-2 text-[10px] font-mono tracking-[0.2em] uppercase text-white/50">
                    {copy.location}
                  </p>
                  <p className="text-sm font-mono text-white/80">
                    {selectedCircuit.latitude.toFixed(4)}, {selectedCircuit.longitude.toFixed(4)}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-[10px] font-mono tracking-[0.25em] uppercase text-cyan-400/60">
                  {copy.about}
                </h3>
                <p className="text-sm font-mono leading-relaxed text-white/70">
                  {locale === "zh" ? selectedCircuit.description : selectedCircuit.descriptionEn}
                </p>
                <p className="text-xs font-mono text-cyan-400/60">
                  {locale === "zh" ? "更多信息: " : "More information: "}
                  <a 
                    href="https://f1chronicle.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 hover:underline"
                  >
                    f1chronicle.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
