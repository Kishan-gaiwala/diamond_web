"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ShieldCheck, X } from "lucide-react";

interface StoneItem {
  id: string;
  name: string;
  cut: string;
  carat: string;
  color: string;
  clarity: string;
  origin: string;
  price: string;
  accent: string;
  story: string;
  dossier: string;
}

const SIGNATURE_STONES: StoneItem[] = [
  {
    id: "sovereign",
    name: "The Aurelia Sovereign",
    cut: "Tolkowsky Round Brilliant",
    carat: "5.14 ct",
    color: "D (Type IIa)",
    clarity: "Flawless (FL)",
    origin: "Botswana · Antwerp Cut",
    price: "$485,000",
    accent: "from-[#e2f1ff]/25 via-white/10 to-[#d4af37]/15",
    story:
      "Cut from a 14.2-carat Type IIa octahedron over 190 hours of master polishing. Exhibits zero nitrogen impurities and textbook Hearts & Arrows symmetry.",
    dossier: "GIA #2245981042 · Triple Excellent",
  },
  {
    id: "geneva",
    name: "The Geneva Emerald",
    cut: "Architectural Emerald Step",
    carat: "4.02 ct",
    color: "D",
    clarity: "VVS1",
    origin: "Canada · Geneva Vault",
    price: "$290,000",
    accent: "from-[#d4af37]/20 via-white/10 to-[#a8d5ff]/15",
    story:
      "Hall-of-mirrors clarity with razor-sharp parallel step facets. Designed for collectors who prize architectural stillness over scattered sparkle.",
    dossier: "GIA #6198420311 · Ex Polish / Ex Sym",
  },
  {
    id: "solaris",
    name: "The Solaris Cushion",
    cut: "Modified Cushion Brilliant",
    carat: "3.80 ct",
    color: "Fancy Intense Yellow",
    clarity: "IF (Internally Flawless)",
    origin: "South Africa · Antwerp Cut",
    price: "$340,000",
    accent: "from-[#f5d061]/30 via-[#d4af37]/15 to-transparent",
    story:
      "Naturally saturated golden fire locked within a pillowed antique-inspired silhouette. Only 1 in 10,000 diamonds achieves this pure canary hue.",
    dossier: "GIA #5184930227 · Natural Fancy Intense",
  },
  {
    id: "nocturne",
    name: "The Nocturne Princess",
    cut: "Royal Princess Brilliant",
    carat: "3.25 ct",
    color: "E",
    clarity: "IF",
    origin: "Namibia · New York Salon",
    price: "$215,000",
    accent: "from-[#cbd5e1]/20 via-[#d4af37]/10 to-transparent",
    story:
      "Crisp 90-degree corners paired with four-chevron pavilion facets that ignite edge-to-edge scintillation under evening candlelight.",
    dossier: "GIA #1182947503 · Ideal Proportions",
  },
];

export default function CollectionSection() {
  const [activeStone, setActiveStone] = useState<StoneItem | null>(null);

  return (
    <section
      id="collection"
      className="relative border-t border-white/10 bg-[#07070a] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase">
              03 · Curated Vault (Demo Portfolio)
            </span>
            <h2 className="font-serif-luxury mt-4 text-4xl font-light text-white sm:text-5xl">
              Signature{" "}
              <span className="italic text-[#e8d089]">Solitaires</span>
            </h2>
          </div>
          <p className="max-w-md text-sm font-light text-white/55">
            Each stone below represents our flagship atelier specifications—available
            for bespoke high-jewelry mounting or private acquisition.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SIGNATURE_STONES.map((stone, idx) => (
            <motion.article
              key={stone.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: idx * 0.08 }}
              onClick={() => setActiveStone(stone)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#0b0c10] p-8 transition-all hover:border-[#d4af37]/50"
            >
              {/* Subtle Refractive Glow */}
              <div
                className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br ${stone.accent} opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-80`}
              />

              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#d4af37] uppercase">
                    {stone.cut}
                  </span>
                  <h3 className="font-serif-luxury mt-2 text-3xl text-white">
                    {stone.name}
                  </h3>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/65 transition-all group-hover:border-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#050507]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <p className="relative z-10 mt-4 line-clamp-2 text-sm leading-relaxed font-light text-white/60">
                {stone.story}
              </p>

              <div className="relative z-10 mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                <div>
                  <div className="font-mono text-[10px] text-white/40 uppercase">
                    Carat
                  </div>
                  <div className="mt-1 text-sm font-medium text-white">
                    {stone.carat}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] text-white/40 uppercase">
                    Color / Clarity
                  </div>
                  <div className="mt-1 text-sm font-medium text-white">
                    {stone.color} · {stone.clarity}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[10px] text-white/40 uppercase">
                    Valuation
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#e8d089]">
                    {stone.price}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Stone Dossier Modal */}
      <AnimatePresence>
        {activeStone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveStone(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl border border-[#d4af37]/30 bg-[#0b0c10] p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveStone(null)}
                aria-label="Close modal"
                className="absolute top-6 right-6 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 hover:border-white/40 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-[10px] tracking-[0.25em] text-[#d4af37] uppercase">
                {activeStone.cut}
              </span>
              <h3 className="font-serif-luxury mt-2 text-3xl text-white sm:text-4xl">
                {activeStone.name}
              </h3>
              <p className="mt-4 text-sm leading-relaxed font-light text-white/70">
                {activeStone.story}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <div>
                  <div className="font-mono text-[10px] text-white/45 uppercase">
                    Weight
                  </div>
                  <div className="mt-0.5 text-sm text-white">
                    {activeStone.carat}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] text-white/45 uppercase">
                    Grade
                  </div>
                  <div className="mt-0.5 text-sm text-white">
                    {activeStone.color} / {activeStone.clarity}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] text-white/45 uppercase">
                    Provenance
                  </div>
                  <div className="mt-0.5 text-sm text-white">
                    {activeStone.origin}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] text-white/45 uppercase">
                    Estimated Value
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#e8d089]">
                    {activeStone.price}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-white/60">
                  <ShieldCheck className="h-4 w-4 text-[#d4af37]" />
                  {activeStone.dossier}
                </div>
                <a
                  href="#consultation"
                  onClick={() => setActiveStone(null)}
                  className="rounded-full bg-[#d4af37] px-5 py-2 text-xs font-semibold tracking-wider text-[#050507] uppercase hover:bg-[#e8d089]"
                >
                  Request Viewing
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
