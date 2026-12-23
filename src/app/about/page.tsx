"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Award, Diamond, Globe2, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";

const MILESTONES = [
  {
    year: "1928",
    title: "The Antwerp Atelier",
    desc: "Henri Aurelia establishes a four-bench cutting house on Hoveniersstraat, dedicated exclusively to ideal optical proportions.",
  },
  {
    year: "1964",
    title: "Geneva High-Jewelry Vault",
    desc: "Aurelia & Co. opens its lakeside private salon on Rue du Rhône, serving European royal houses and private collectors.",
  },
  {
    year: "1998",
    title: "Sub-Micron Laser Tomography",
    desc: "Among the first ateliers in Europe to pair hand-guided scaife polishing with 3D Sarine internal crystal mapping.",
  },
  {
    year: "2026",
    title: "Fourth-Generation Mastery",
    desc: "Operating across Antwerp, Geneva, and New York with 100% blockchain-verified Kimberley Process provenance.",
  },
];

const MASTER_ARTISANS = [
  {
    name: "Julian Aurelia",
    role: "Chief Gemologist & 4th-Gen Director",
    tenure: "28 Years · Antwerp",
    bio: "Specializes in Type IIa rough acquisition and optical symmetry grading.",
  },
  {
    name: "Claire Vermeulen",
    role: "Master Brillianteer",
    tenure: "22 Years · Antwerp",
    bio: "Leads final 57-facet scaife polishing to achieve 0.05° Hearts & Arrows precision.",
  },
  {
    name: "Marcus Lindqvist",
    role: "Head of Haute Joaillerie",
    tenure: "17 Years · Geneva",
    bio: "Architects bespoke platinum and 18k champagne-gold settings for signature solitaires.",
  },
];

const PILLARS = [
  {
    icon: Diamond,
    title: "0.01% Rough Selection",
    desc: "We reject 99.99% of gem-quality rough, accepting only Type IIa and rare fancy crystals with pristine lattice structure.",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Conflict Provenance",
    desc: "Every diamond is sealed with Kimberley Process certification, mine-to-finger ledger tracking, and GIA laser inscription.",
  },
  {
    icon: Award,
    title: "Triple Excellent Standard",
    desc: "No stone leaves our vault without achieving GIA Triple Excellent (Cut, Polish, Symmetry) and independent light-return verification.",
  },
  {
    icon: Globe2,
    title: "Private Global Salons",
    desc: "By-appointment viewings in Antwerp, Geneva, and New York, plus encrypted live-loupe consultations worldwide.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050507] text-[#f5f5f7]">
      <Navbar />

      {/* Editorial Header */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-16 left-1/2 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-[#d4af37]/[0.06] blur-[150px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-white/50 uppercase transition-colors hover:text-[#e8d089]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="mt-8 max-w-3xl"
          >
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase">
              About Maison Aurelia &amp; Co.
            </span>
            <h1 className="font-serif-luxury mt-4 text-5xl leading-[1.06] font-light text-white sm:text-6xl">
              Ninety-Eight Years of{" "}
              <span className="italic text-[#e8d089]">
                Uncompromising Light.
              </span>
            </h1>
            <p className="mt-6 text-base leading-relaxed font-light text-white/65 sm:text-lg">
              Founded in Antwerp in 1928, Aurelia &amp; Co. is an independent
              family-held diamond house. We exist for a singular pursuit:
              transforming Earth’s rarest carbon crystals into instruments of
              pure optical brilliance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="border-t border-white/10 bg-[#07070a] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-[#0b0c10] p-7"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4af37]/30 bg-[#d4af37]/10 text-[#e8d089]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h2 className="mt-5 text-base font-medium text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed font-light text-white/55">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Heritage Timeline */}
      <section className="border-t border-white/10 bg-[#050507] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase">
            Chronicle
          </span>
          <h2 className="font-serif-luxury mt-3 text-4xl font-light text-white sm:text-5xl">
            A Century in{" "}
            <span className="italic text-[#e8d089]">Four Chapters</span>
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m, idx) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-7"
              >
                <div className="font-serif-luxury text-4xl italic text-[#e8d089]">
                  {m.year}
                </div>
                <h3 className="mt-4 text-lg font-medium text-white">
                  {m.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed font-light text-white/55">
                  {m.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Master Artisans (Demo Leadership) */}
      <section className="border-t border-white/10 bg-[#07070a] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase">
                The Masters (Demo Profiles)
              </span>
              <h2 className="font-serif-luxury mt-3 text-4xl font-light text-white sm:text-5xl">
                Custodians of{" "}
                <span className="italic text-[#e8d089]">the Craft</span>
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 px-6 py-2.5 text-xs tracking-[0.2em] text-[#e8d089] uppercase transition-all hover:bg-[#d4af37] hover:text-[#050507]"
            >
              Meet Our Gemologists →
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MASTER_ARTISANS.map((person, idx) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="rounded-3xl border border-white/10 bg-[#0b0c10] p-8"
              >
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#d4af37] uppercase">
                  {person.tenure}
                </span>
                <h3 className="font-serif-luxury mt-3 text-3xl text-white">
                  {person.name}
                </h3>
                <div className="mt-1 text-xs font-medium tracking-wider text-white/75 uppercase">
                  {person.role}
                </div>
                <p className="mt-4 text-sm leading-relaxed font-light text-white/55">
                  {person.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
