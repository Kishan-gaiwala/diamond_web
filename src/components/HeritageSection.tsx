"use client";

import React from "react";
import { motion } from "framer-motion";

const STATS = [
  {
    value: "98",
    unit: "Years",
    label: "Antwerp Heritage",
    detail: "Four generations of master diamond cutters since 1928.",
  },
  {
    value: "0.01%",
    unit: "Rarity",
    label: "Rough Selection",
    detail: "Only museum-grade Type IIa & rare fancy crystals enter our vault.",
  },
  {
    value: "57",
    unit: "Facets",
    label: "Optical Symmetry",
    detail: "Aligned within 0.05° tolerance for maximal fire and scintillation.",
  },
  {
    value: "100%",
    unit: "Ethical",
    label: "Origin Provenance",
    detail: "Blockchain-sealed Kimberley Process & GIA dossier on every stone.",
  },
];

export default function HeritageSection() {
  return (
    <section
      id="heritage"
      className="relative border-t border-white/10 bg-[#07070a] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase">
              01 · The Maison
            </span>
            <h2 className="font-serif-luxury mt-4 text-4xl leading-[1.1] font-light text-white sm:text-5xl">
              Where Geological Time Meets{" "}
              <span className="italic text-[#e8d089]">
                Architectural Precision.
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-base leading-relaxed font-light text-white/60 lg:col-span-5"
          >
            Founded in Antwerp’s historic diamond quarter, Aurelia &amp; Co.
            treats every rough crystal as an unrepeatable sculpture. Rather than
            cutting for maximum carat retention, our masters sacrifice weight to
            unlock pure optical brilliance.
          </motion.p>
        </div>

        {/* Metrics Grid */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:border-[#d4af37]/40 hover:bg-white/[0.035]"
            >
              <div className="flex items-baseline gap-2">
                <span className="font-serif-luxury text-5xl font-light text-white">
                  {stat.value}
                </span>
                <span className="font-mono text-xs tracking-widest text-[#d4af37] uppercase">
                  {stat.unit}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-medium tracking-[0.15em] text-white/90 uppercase">
                {stat.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed font-light text-white/50">
                {stat.detail}
              </p>
              <div className="absolute right-0 bottom-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/0 to-transparent transition-all duration-500 group-hover:via-[#d4af37]/60" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
