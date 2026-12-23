"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Layers, Sparkles, Sun } from "lucide-react";

const ANATOMY_ITEMS = [
  {
    id: "table",
    title: "The Table & Crown",
    metric: "56.0% Ratio · 34.5° Angle",
    icon: Sun,
    summary:
      "The primary window through which light enters the diamond. Our 34.5° crown angle splits white light into spectral fire without sacrificing brightness.",
    specs: [
      { label: "Table Diameter", value: "55.5% – 56.8%" },
      { label: "Crown Height", value: "15.8% – 16.2%" },
      { label: "Star & Bezel Facets", value: "16 Precision Planes" },
    ],
  },
  {
    id: "girdle",
    title: "Micro-Faceted Girdle",
    metric: "2.5% Medium · Laser Inscribed",
    icon: Layers,
    summary:
      "The structural perimeter balancing durability and light retention. Each Aurelia stone carries a microscopic laser-inscribed GIA dossier number invisible to the naked eye.",
    specs: [
      { label: "Girdle Thickness", value: "Medium (2.5% – 3.0%)" },
      { label: "Finish", value: "Bruted & Micro-Polished" },
      { label: "Inscription", value: "Sub-Micron Cold Laser" },
    ],
  },
  {
    id: "pavilion",
    title: "The Pavilion Mirror",
    metric: "40.75° Angle · 43.1% Depth",
    icon: Compass,
    summary:
      "Engineered to achieve 100% total internal reflection. Light entering the crown strikes opposing pavilion facets at the critical angle and returns straight to the observer’s eye.",
    specs: [
      { label: "Pavilion Angle", value: "40.7° – 40.9°" },
      { label: "Pavilion Depth", value: "42.8% – 43.4%" },
      { label: "Optical Return", value: "99.4% Hearts & Arrows" },
    ],
  },
  {
    id: "culet",
    title: "Pointed Culet",
    metric: "None / Pointed · Zero Leakage",
    icon: Sparkles,
    summary:
      "Terminated to an exact mathematical apex so no light escapes through the base of the stone, preserving an unbroken halo of scintillation across the entire table.",
    specs: [
      { label: "Culet Grade", value: "Pointed (GIA None)" },
      { label: "Light Leakage", value: "< 0.3% Measured" },
      { label: "Polish & Symmetry", value: "Triple Excellent (3EX)" },
    ],
  },
];

export default function CutAnatomySection() {
  const [selectedId, setSelectedId] = useState(ANATOMY_ITEMS[0].id);
  const current =
    ANATOMY_ITEMS.find((item) => item.id === selectedId) ?? ANATOMY_ITEMS[0];

  return (
    <section
      id="anatomy"
      className="relative border-t border-white/10 bg-[#050507] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase">
            02 · Optical Architecture
          </span>
          <h2 className="font-serif-luxury mt-4 text-4xl font-light text-white sm:text-5xl">
            Anatomy of a{" "}
            <span className="italic text-[#e8d089]">Perfect Cut</span>
          </h2>
          <p className="mt-4 text-base font-light text-white/60">
            Explore how each geometric plane collaborates to bend, disperse, and
            return light with unmatched intensity.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Selector List */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {ANATOMY_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? "border-[#d4af37]/60 bg-[#d4af37]/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      isSelected
                        ? "border-[#d4af37]/60 bg-[#d4af37]/20 text-[#e8d089]"
                        : "border-white/10 bg-white/5 text-white/55"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[#d4af37] uppercase">
                      0{idx + 1} · {item.metric}
                    </div>
                    <div className="mt-1 text-lg font-medium text-white">
                      {item.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Optical Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.015] to-transparent p-8 sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-6">
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.22em] text-[#e8d089] uppercase">
                        {current.metric}
                      </span>
                      <h3 className="font-serif-luxury mt-2 text-3xl text-white sm:text-4xl">
                        {current.title}
                      </h3>
                    </div>
                    <div className="hidden h-14 w-14 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 sm:flex">
                      <current.icon className="h-6 w-6 text-[#e8d089]" />
                    </div>
                  </div>

                  <p className="mt-6 text-base leading-relaxed font-light text-white/75 sm:text-lg">
                    {current.summary}
                  </p>

                  {/* Interactive Animated Optical Light-Ray Diagram */}
                  <div className="mt-8 flex items-center justify-center rounded-2xl border border-white/10 bg-[#050507]/70 p-6">
                    <svg
                      viewBox="0 0 320 175"
                      className="h-40 w-full max-w-sm overflow-visible"
                      fill="none"
                    >
                      {/* Diamond Cross-Section Silhouette */}
                      <polygon
                        points="95,30 225,30 275,65 275,73 160,158 45,73 45,65"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1.2"
                        fill="rgba(255,255,255,0.02)"
                      />
                      {/* Internal Facet Lines */}
                      <line x1="95" y1="30" x2="120" y2="65" stroke="rgba(255,255,255,0.12)" strokeWidth="0.9" />
                      <line x1="225" y1="30" x2="200" y2="65" stroke="rgba(255,255,255,0.12)" strokeWidth="0.9" />
                      <line x1="45" y1="65" x2="275" y2="65" stroke="rgba(255,255,255,0.14)" strokeWidth="0.9" />
                      <line x1="45" y1="73" x2="275" y2="73" stroke="rgba(255,255,255,0.14)" strokeWidth="0.9" />
                      <line x1="120" y1="73" x2="160" y2="158" stroke="rgba(255,255,255,0.12)" strokeWidth="0.9" />
                      <line x1="200" y1="73" x2="160" y2="158" stroke="rgba(255,255,255,0.12)" strokeWidth="0.9" />

                      {/* Zone Highlight */}
                      {current.id === "table" && (
                        <polygon
                          points="95,30 225,30 275,65 45,65"
                          stroke="#e8d089"
                          strokeWidth="1.8"
                          fill="rgba(212,175,55,0.12)"
                        />
                      )}
                      {current.id === "girdle" && (
                        <rect
                          x="44"
                          y="64"
                          width="232"
                          height="10"
                          stroke="#e8d089"
                          strokeWidth="1.8"
                          fill="rgba(212,175,55,0.18)"
                        />
                      )}
                      {current.id === "pavilion" && (
                        <polygon
                          points="45,73 275,73 160,158"
                          stroke="#e8d089"
                          strokeWidth="1.8"
                          fill="rgba(212,175,55,0.1)"
                        />
                      )}
                      {current.id === "culet" && (
                        <circle
                          cx="160"
                          cy="158"
                          r="9"
                          stroke="#e8d089"
                          strokeWidth="1.8"
                          fill="rgba(212,175,55,0.25)"
                        />
                      )}

                      {/* Animated Total Internal Reflection Light Rays */}
                      <motion.path
                        d="M 125 6 L 125 30 L 100 112 L 220 112 L 195 30 L 195 6"
                        stroke="#fde047"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, opacity: 0.3 }}
                        animate={{ pathLength: [0, 1, 1], opacity: [0.3, 1, 0.2] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.path
                        d="M 160 4 L 160 30 L 126 132 L 194 132 L 160 30 L 145 4"
                        stroke="#7dd3fc"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, opacity: 0.2 }}
                        animate={{ pathLength: [0, 1, 1], opacity: [0.2, 0.95, 0.2] }}
                        transition={{ duration: 2.6, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </svg>
                  </div>
                </div>

                {/* Spec Table */}
                <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
                  {current.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl border border-white/5 bg-white/[0.02] p-4"
                    >
                      <div className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase">
                        {spec.label}
                      </div>
                      <div className="mt-1.5 text-sm font-medium text-[#e8d089]">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
