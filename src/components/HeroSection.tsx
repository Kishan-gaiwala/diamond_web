"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, Play, Pause, Sparkles } from "lucide-react";
import type { CutStage } from "@/components/DiamondHeroCanvas";
import type { DiamondCutType } from "@/lib/diamondGeometry";

const DiamondHeroCanvas = dynamic(
  () => import("@/components/DiamondHeroCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-44 w-44 animate-pulse rounded-full border border-[#d4af37]/25 bg-[#d4af37]/5 blur-sm" />
      </div>
    ),
  }
);

const STAGES: { id: CutStage; step: string; label: string; desc: string }[] = [
  {
    id: "rough",
    step: "01",
    label: "Rough Octahedron",
    desc: "Type IIa natural crystal prior to cleaving",
  },
  {
    id: "faceting",
    step: "02",
    label: "Laser Faceting",
    desc: "Sub-micron optical mapping & facet alignment",
  },
  {
    id: "brilliant",
    step: "03",
    label: "Ideal Brilliant",
    desc: "Maximum fire, scintillation & total internal reflection",
  },
];

const CUT_PROFILES: { id: DiamondCutType; label: string; facets: string }[] = [
  { id: "round", label: "Round Brilliant", facets: "57 Facets" },
  { id: "emerald", label: "Emerald Step", facets: "50 Facets" },
  { id: "princess", label: "Princess", facets: "58 Facets" },
];

export default function HeroSection() {
  const [stage, setStage] = useState<CutStage>("brilliant");
  const [cutType, setCutType] = useState<DiamondCutType>("round");
  const [autoCycle, setAutoCycle] = useState<boolean>(false);

  // Cinematic auto-cycle through Rough -> Faceting -> Brilliant on initial visit
  useEffect(() => {
    if (!autoCycle) return;
    const order: CutStage[] = ["rough", "faceting", "brilliant"];
    const timer = setInterval(() => {
      setStage((prev) => {
        const idx = order.indexOf(prev);
        return order[(idx + 1) % order.length];
      });
    }, 4200);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const activeStageMeta = STAGES.find((s) => s.id === stage) ?? STAGES[2];

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#050507] pt-24 pb-14">
      {/* Subtle Ambient Radial Spotlights */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 right-[12%] h-[520px] w-[520px] rounded-full bg-[#d4af37]/[0.06] blur-[140px]" />
        <div className="absolute bottom-1/4 left-[8%] h-[420px] w-[420px] rounded-full bg-[#8ec5ff]/[0.04] blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(255,255,255,0.03),transparent_60%)]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:px-10">
        {/* Left Editorial Column */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/5 px-4 py-1.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#e8d089]" />
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#e8d089] uppercase">
              Antwerp Master Cutters · Since 1928
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-luxury text-5xl leading-[1.03] font-light tracking-tight text-white sm:text-6xl xl:text-7xl"
          >
            Light, Captured{" "}
            <span className="block italic text-[#e8d089]">in Eternity.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-6 max-w-xl text-base leading-relaxed font-light text-white/65 sm:text-lg"
          >
            From raw geological marvel to mathematically perfected brilliance.
            Maison Aurelia &amp; Co. sculpts the top 0.01% of Type IIa rough
            diamonds with sub-micron optical precision.
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#collection"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f0d788] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#050507] uppercase shadow-[0_0_30px_rgba(212,175,55,0.28)] transition-all hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(212,175,55,0.45)]"
            >
              Explore Signature Stones
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="/diamonds"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-xs font-medium tracking-[0.2em] text-white/85 uppercase transition-colors hover:border-[#d4af37]/60 hover:text-[#e8d089]"
            >
              All 8 Diamond Cuts (3D)
            </a>
          </motion.div>

          {/* Interactive 3D Cut Stage Controller */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.6 }}
            className="mt-12 w-full max-w-xl rounded-2xl border border-white/10 bg-white/[0.025] p-4 backdrop-blur-md"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.22em] text-white/50 uppercase">
                Live 3D Cut Transformation
              </span>
              <button
                type="button"
                onClick={() => setAutoCycle((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#e8d089] transition-colors hover:border-[#d4af37]/50"
              >
                {autoCycle ? (
                  <>
                    <Pause className="h-2.5 w-2.5" /> AUTO SEQUENCE
                  </>
                ) : (
                  <>
                    <Play className="h-2.5 w-2.5" /> PAUSED
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {STAGES.map((item) => {
                const active = stage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setAutoCycle(false);
                      setStage(item.id);
                    }}
                    className={`flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-all ${
                      active
                        ? "border-[#d4af37]/70 bg-[#d4af37]/12 text-white"
                        : "border-white/5 bg-white/[0.02] text-white/55 hover:border-white/15 hover:text-white/85"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-[#d4af37]">
                      {item.step}
                    </span>
                    <span className="mt-0.5 text-xs font-medium">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-3 font-mono text-[11px] text-white/50">
              {activeStageMeta.desc}
            </p>
          </motion.div>
        </div>

        {/* Right 3D Diamond Interactive Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 relative flex h-[440px] flex-col items-center justify-center sm:h-[540px] lg:order-2 lg:col-span-6 lg:h-[640px]"
        >
          {/* Optical Telemetry Top HUD */}
          <div className="pointer-events-none absolute top-2 right-2 left-2 z-20 flex items-center justify-between px-3">
            <div className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
              RI 2.417 · DISPERSION 0.044
            </div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#e8d089]/80 uppercase">
              DRAG TO INSPECT 360°
            </div>
          </div>

          <DiamondHeroCanvas cutType={cutType} stage={stage} />

          {/* Cut Profile Selector Pill at Bottom of 3D Stage */}
          <div className="z-20 -mt-4 flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-[#0b0c10]/85 p-1.5 backdrop-blur-md">
            {CUT_PROFILES.map((profile) => {
              const selected = cutType === profile.id;
              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => setCutType(profile.id)}
                  className={`rounded-full px-4 py-1.5 text-[11px] tracking-wider transition-all ${
                    selected
                      ? "bg-[#d4af37] font-semibold text-[#050507]"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {profile.label}
                  <span className="ml-1.5 opacity-65">· {profile.facets}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
