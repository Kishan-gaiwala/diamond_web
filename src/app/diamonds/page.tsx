"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import type {
  DiamondColorId,
  GalleryAnimMode,
} from "@/components/DiamondGalleryCanvas";
import type { DiamondCutType } from "@/lib/diamondGeometry";

const DiamondGalleryCanvas = dynamic(
  () => import("@/components/DiamondGalleryCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-44 w-44 animate-pulse rounded-full border border-[#d4af37]/30 bg-[#d4af37]/5" />
      </div>
    ),
  }
);

interface CutSpec {
  id: DiamondCutType;
  roman: string;
  name: string;
  facets: string;
  ratio: string;
  origin: string;
  brilliance: number;
  fire: number;
  description: string;
}

const ALL_CUTS: CutSpec[] = [
  {
    id: "round",
    roman: "I",
    name: "Round Brilliant",
    facets: "57 Facets",
    ratio: "1.00 – 1.02",
    origin: "Tolkowsky 1919",
    brilliance: 99,
    fire: 98,
    description:
      "The undisputed benchmark of optical symmetry. Engineered with 57 precision planes to return 99% of incoming light.",
  },
  {
    id: "emerald",
    roman: "II",
    name: "Emerald Step",
    facets: "50 Facets",
    ratio: "1.30 – 1.45",
    origin: "Art Deco 1920s",
    brilliance: 84,
    fire: 78,
    description:
      "Architectural parallel step-cut facets create a hypnotic hall-of-mirrors effect that rewards Flawless & VVS clarity.",
  },
  {
    id: "princess",
    roman: "III",
    name: "Princess",
    facets: "58 Facets",
    ratio: "1.00 – 1.05",
    origin: "Modern 1980",
    brilliance: 94,
    fire: 92,
    description:
      "Sharp 90° geometric corners paired with deep chevron pavilion facets for fierce edge-to-edge scintillation.",
  },
  {
    id: "oval",
    roman: "IV",
    name: "Oval Brilliant",
    facets: "57 Facets",
    ratio: "1.35 – 1.50",
    origin: "Lazare Kaplan 1957",
    brilliance: 95,
    fire: 93,
    description:
      "Combines the explosive fire of a Round Brilliant with a graceful elongated silhouette that amplifies apparent carat size.",
  },
  {
    id: "pear",
    roman: "V",
    name: "Pear Teardrop",
    facets: "58 Facets",
    ratio: "1.45 – 1.65",
    origin: "Lodewyk van Bercken 1458",
    brilliance: 92,
    fire: 90,
    description:
      "A fluid teardrop fusion of round brilliance and marquise taper, prized for royal pendant & solitaire commissions.",
  },
  {
    id: "marquise",
    roman: "VI",
    name: "Marquise Navette",
    facets: "56 Facets",
    ratio: "1.75 – 2.15",
    origin: "King Louis XV",
    brilliance: 90,
    fire: 89,
    description:
      "Named for the Marquise de Pompadour, its dramatic boat-shaped crown maximizes surface spread per carat.",
  },
  {
    id: "heart",
    roman: "VII",
    name: "Heart Brilliant",
    facets: "59 Facets",
    ratio: "0.95 – 1.05",
    origin: "Royal Vault Heritage",
    brilliance: 91,
    fire: 92,
    description:
      "Demands extraordinary symmetry between cleft, lobes, and tip—only master Antwerp cutters attempt Type IIa hearts.",
  },
  {
    id: "cushion",
    roman: "VIII",
    name: "Cushion Brilliant",
    facets: "58 Facets",
    ratio: "1.00 – 1.15",
    origin: "19th-Century Candlelight",
    brilliance: 93,
    fire: 96,
    description:
      "Pillowed rounded corners and broad facets engineered to disperse romantic, fiery flashes under warm evening light.",
  },
];

const COLOR_OPTIONS: {
  id: DiamondColorId;
  label: string;
  swatch: string;
}[] = [
  { id: "white", label: "D-Colorless", swatch: "bg-white" },
  { id: "canary", label: "Fancy Canary", swatch: "bg-[#f5d76e]" },
  { id: "rose", label: "Fancy Rose", swatch: "bg-[#f4a4be]" },
  { id: "ocean", label: "Hope Blue", swatch: "bg-[#7dd3fc]" },
];

const ANIM_MODES: { id: GalleryAnimMode; label: string; icon: typeof Eye }[] = [
  { id: "orbit", label: "Showcase Orbit", icon: Eye },
  { id: "laser", label: "Laser Facet Scan", icon: Compass },
  { id: "dispersion", label: "Dispersion Tilt", icon: Sparkles },
];

export default function DiamondsGalleryPage() {
  const [selectedCut, setSelectedCut] = useState<DiamondCutType>("round");
  const [colorId, setColorId] = useState<DiamondColorId>("white");
  const [animMode, setAnimMode] = useState<GalleryAnimMode>("orbit");

  const activeIdx = ALL_CUTS.findIndex((c) => c.id === selectedCut);
  const activeSpec = ALL_CUTS[activeIdx] ?? ALL_CUTS[0];

  const stepCut = (dir: -1 | 1) => {
    const nextIdx = (activeIdx + dir + ALL_CUTS.length) % ALL_CUTS.length;
    setSelectedCut(ALL_CUTS[nextIdx].id);
  };

  const handleInspectCut = (id: DiamondCutType) => {
    setSelectedCut(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#050507] text-[#f5f5f7]">
      <Navbar />

      {/* Panoramic Centered Vault Stage (Distinct from Home Split Hero) */}
      <section className="relative overflow-hidden pt-28 pb-16">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-28 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-[#d4af37]/[0.07] blur-[160px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          {/* Top Breadcrumb + Centered Title */}
          <div className="flex flex-col items-center text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-white/50 uppercase transition-colors hover:text-[#e8d089]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Return to Maison Intro
            </Link>

            <span className="mt-5 font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase">
              Cut {activeSpec.roman} of VIII · {activeSpec.origin}
            </span>
            <h1 className="font-serif-luxury mt-2 text-4xl font-light text-white sm:text-6xl">
              {activeSpec.name}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed font-light text-white/60 sm:text-base">
              {activeSpec.description}
            </p>
          </div>

          {/* Full-Width Centered 3D Vault Stage */}
          <div className="relative mt-8 flex h-[430px] items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-b from-[#090a0f] via-[#06070a] to-[#090a0f] sm:h-[520px]">
            {/* Left / Right Cut Navigation Arrows */}
            <button
              type="button"
              onClick={() => stepCut(-1)}
              aria-label="Previous diamond cut"
              className="absolute left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#050507]/70 text-white/75 backdrop-blur-md transition-all hover:border-[#d4af37] hover:text-[#e8d089] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => stepCut(1)}
              aria-label="Next diamond cut"
              className="absolute right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#050507]/70 text-white/75 backdrop-blur-md transition-all hover:border-[#d4af37] hover:text-[#e8d089] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Floating Top-Left Dossier Telemetry */}
            <div className="pointer-events-none absolute top-5 left-6 z-20 hidden rounded-2xl border border-white/10 bg-[#050507]/70 px-4 py-3 backdrop-blur-md md:block">
              <div className="font-mono text-[9px] tracking-[0.22em] text-[#d4af37] uppercase">
                Optical Dossier
              </div>
              <div className="mt-1.5 flex items-center gap-5 font-mono text-xs text-white/85">
                <span>{activeSpec.facets}</span>
                <span className="text-white/25">·</span>
                <span>Ratio {activeSpec.ratio}</span>
                <span className="text-white/25">·</span>
                <span>RI 2.417</span>
              </div>
            </div>

            {/* Top-Right Hint */}
            <div className="pointer-events-none absolute top-6 right-6 z-20 hidden font-mono text-[10px] tracking-[0.22em] text-[#e8d089]/75 uppercase md:block">
              DRAG TO INSPECT 360°
            </div>

            <DiamondGalleryCanvas
              cutType={selectedCut}
              colorId={colorId}
              animMode={animMode}
            />
          </div>

          {/* Unified Studio Control Dock */}
          <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 lg:grid-cols-12 lg:items-center">
            {/* Cut Selector Pills */}
            <div className="flex flex-wrap gap-1.5 lg:col-span-6">
              {ALL_CUTS.map((cut) => {
                const active = cut.id === selectedCut;
                return (
                  <button
                    key={cut.id}
                    type="button"
                    onClick={() => setSelectedCut(cut.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs tracking-wide transition-all ${
                      active
                        ? "bg-[#d4af37] font-semibold text-[#050507]"
                        : "bg-white/[0.03] text-white/65 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {cut.name}
                  </button>
                );
              })}
            </div>

            {/* Color Swatches */}
            <div className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-center">
              {COLOR_OPTIONS.map((c) => {
                const active = colorId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    title={c.label}
                    onClick={() => setColorId(c.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] transition-all ${
                      active
                        ? "border-[#d4af37] bg-[#d4af37]/15 text-[#e8d089]"
                        : "border-white/10 text-white/60 hover:border-white/25"
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${c.swatch}`} />
                    {c.label}
                  </button>
                );
              })}
            </div>

            {/* Animation Mode Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 lg:col-span-3 lg:justify-end">
              {ANIM_MODES.map((mode) => {
                const Icon = mode.icon;
                const active = animMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setAnimMode(mode.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] transition-all ${
                      active
                        ? "border-[#d4af37] bg-[#d4af37]/15 text-[#e8d089]"
                        : "border-white/10 text-white/60 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2-Column Editorial Cut Matrix */}
      <section className="border-t border-white/10 bg-[#07070a] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] tracking-[0.26em] text-[#d4af37] uppercase">
                Optical Index
              </span>
              <h2 className="font-serif-luxury mt-2 text-3xl font-light text-white sm:text-4xl">
                All Eight{" "}
                <span className="italic text-[#e8d089]">Master Silhouettes</span>
              </h2>
            </div>
            <p className="font-mono text-xs text-white/45">
              Click any cut below to load it into the 3D studio above.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ALL_CUTS.map((cut, idx) => {
              const active = cut.id === selectedCut;
              return (
                <motion.div
                  key={cut.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.04 }}
                  onClick={() => handleInspectCut(cut.id)}
                  className={`group flex cursor-pointer items-start justify-between gap-6 rounded-2xl border p-6 transition-all ${
                    active
                      ? "border-[#d4af37] bg-[#d4af37]/10"
                      : "border-white/10 bg-[#0b0c10] hover:border-[#d4af37]/50"
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-serif-luxury text-2xl italic text-[#d4af37]">
                        {cut.roman}.
                      </span>
                      <h3 className="font-serif-luxury text-2xl text-white">
                        {cut.name}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed font-light text-white/60">
                      {cut.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-4 font-mono text-[10px] text-white/50 uppercase">
                      <span>{cut.facets}</span>
                      <span>·</span>
                      <span>Ratio {cut.ratio}</span>
                      <span>·</span>
                      <span className="text-[#e8d089]">{cut.origin}</span>
                    </div>
                  </div>

                  {/* Right Optical Meters */}
                  <div className="hidden w-32 shrink-0 space-y-3 sm:block">
                    <div>
                      <div className="mb-1 flex justify-between font-mono text-[9px] text-white/50 uppercase">
                        <span>Brilliance</span>
                        <span>{cut.brilliance}%</span>
                      </div>
                      <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${cut.brilliance}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7 }}
                          className="h-full bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between font-mono text-[9px] text-white/50 uppercase">
                        <span>Fire</span>
                        <span className="text-[#e8d089]">{cut.fire}%</span>
                      </div>
                      <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${cut.fire}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: 0.1 }}
                          className="h-full bg-[#d4af37]"
                        />
                      </div>
                    </div>
                    <div className="pt-1 text-right font-mono text-[10px] tracking-wider text-[#e8d089] uppercase group-hover:underline">
                      {active ? "Active" : "Load 3D →"}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
