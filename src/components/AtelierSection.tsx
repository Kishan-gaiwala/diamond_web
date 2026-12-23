"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Diamond, MapPin } from "lucide-react";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Ethical Rough Acquisition",
    desc: "Direct sightholder sourcing of crystal-clear Type IIa rough with verified geological origin.",
  },
  {
    step: "02",
    title: "3D Sarine Optical Mapping",
    desc: "Sub-micron laser tomography simulates 10,000+ cut orientations to maximize light return.",
  },
  {
    step: "03",
    title: "Master Cleaving & Polishing",
    desc: "Months of hand-guided bruting and scaife polishing in our Antwerp atelier.",
  },
  {
    step: "04",
    title: "Independent GIA Certification",
    desc: "Every stone is laser-inscribed and accompanied by a sealed provenance dossier.",
  },
];

const SALONS = [
  { city: "Antwerp", address: "Hoveniersstraat 30, 2018 Antwerpen" },
  { city: "Geneva", address: "Rue du Rhône 42, 1204 Genève" },
  { city: "New York", address: "745 Fifth Avenue, Suite 1800" },
];

export default function AtelierSection() {
  const [submitted, setSubmitted] = useState(false);
  const [salon, setSalon] = useState("Antwerp");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Atelier Process */}
      <section
        id="atelier"
        className="relative border-t border-white/10 bg-[#050507] py-28 lg:py-36"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase">
              04 · The Atelier
            </span>
            <h2 className="font-serif-luxury mt-4 text-4xl font-light text-white sm:text-5xl">
              From Earth’s Mantle to{" "}
              <span className="italic text-[#e8d089]">Pure Radiance.</span>
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-7"
              >
                <span className="font-mono text-xs tracking-[0.25em] text-[#d4af37]">
                  STEP {item.step}
                </span>
                <h3 className="mt-4 text-lg font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed font-light text-white/55">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Private Consultation CTA */}
      <section
        id="consultation"
        className="relative border-t border-white/10 bg-[#07070a] py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase">
              05 · Private Salon
            </span>
            <h2 className="font-serif-luxury mt-4 text-4xl font-light text-white sm:text-5xl">
              Commission a{" "}
              <span className="italic text-[#e8d089]">Private Viewing</span>
            </h2>
            <p className="mt-4 max-w-md text-base font-light text-white/60">
              Meet privately with our master gemologists in Antwerp, Geneva, or
              New York—or schedule an encrypted virtual loupe presentation.
            </p>

            <div className="mt-10 space-y-4">
              {SALONS.map((item) => (
                <div
                  key={item.city}
                  className="flex items-center gap-3 text-sm text-white/75"
                >
                  <MapPin className="h-4 w-4 text-[#d4af37]" />
                  <span className="font-medium text-white">{item.city}</span>
                  <span className="text-white/30">·</span>
                  <span className="font-light text-white/55">
                    {item.address}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/10 bg-[#0b0c10] p-8">
              {submitted ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <CheckCircle2 className="h-12 w-12 text-[#e8d089]" />
                  <h3 className="font-serif-luxury mt-4 text-3xl text-white">
                    Invitation Confirmed
                  </h3>
                  <p className="mt-2 max-w-sm text-sm font-light text-white/60">
                    Our {salon} Salon concierge will contact you within 2 hours
                    with private dossier availability. (Demo Mode)
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full border border-white/15 px-5 py-2 text-xs tracking-wider text-white/80 uppercase hover:border-[#d4af37]"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Evelyn Vance"
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-[#d4af37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="client@private-office.ch"
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-[#d4af37] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                      Preferred Salon
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Antwerp", "Geneva", "New York"].map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => setSalon(city)}
                          className={`rounded-xl border py-2.5 text-xs tracking-wider transition-colors ${
                            salon === city
                              ? "border-[#d4af37] bg-[#d4af37]/15 text-[#e8d089]"
                              : "border-white/10 bg-white/[0.02] text-white/60 hover:text-white"
                          }`}
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                      Bespoke Inquiry
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Interested in a 4ct+ D-Flawless Round Brilliant or bespoke high-jewelry commission..."
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-[#d4af37] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-gradient-to-r from-[#d4af37] to-[#f0d788] py-3.5 text-xs font-semibold tracking-[0.22em] text-[#050507] uppercase transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
                  >
                    Request Private Appointment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050507] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-10">
          <div className="flex items-center gap-3">
            <Diamond className="h-4 w-4 text-[#d4af37]" />
            <span className="font-serif-luxury text-base tracking-[0.24em] text-white">
              AURELIA &amp; CO.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-wider text-white/55 uppercase">
            <Link href="/diamonds" className="hover:text-[#e8d089]">
              All Cuts (3D)
            </Link>
            <Link href="/about" className="hover:text-[#e8d089]">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-[#e8d089]">
              Contact Us
            </Link>
          </div>
          <p className="font-mono text-[11px] tracking-wider text-white/40">
            © 2026 AURELIA &amp; CO. HAUTE JOAILLERIE · DEMO PRESENTATION
          </p>
        </div>
      </footer>
    </>
  );
}
