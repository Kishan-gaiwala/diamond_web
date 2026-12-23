"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const SALONS = [
  {
    city: "Antwerp — Flagship Atelier",
    address: "Hoveniersstraat 30, 2018 Antwerpen, Belgium",
    phone: "+32 3 555 0192 (Demo)",
    email: "antwerp@aurelia-diamonds.example",
    hours: "Mon – Fri · 09:30 – 18:00 CET",
  },
  {
    city: "Geneva — Private Vault",
    address: "Rue du Rhône 42, 1204 Genève, Switzerland",
    phone: "+41 22 555 0148 (Demo)",
    email: "geneva@aurelia-diamonds.example",
    hours: "Mon – Sat · 10:00 – 18:30 CET",
  },
  {
    city: "New York — Fifth Avenue Salon",
    address: "745 Fifth Avenue, Suite 1800, New York, NY 10151",
    phone: "+1 212 555 0184 (Demo)",
    email: "newyork@aurelia-diamonds.example",
    hours: "Tue – Sat · 10:00 – 18:00 EST",
  },
];

const INQUIRY_TOPICS = [
  "Private Diamond Viewing",
  "Bespoke Engagement Commission",
  "Investment-Grade Type IIa",
  "Virtual Loupe Presentation",
];

export default function ContactPage() {
  const [salon, setSalon] = useState("Antwerp — Flagship Atelier");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#050507] text-[#f5f5f7]">
      <Navbar />

      <section className="relative overflow-hidden pt-32 pb-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-20 right-[12%] h-[460px] w-[460px] rounded-full bg-[#d4af37]/[0.07] blur-[150px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-white/50 uppercase transition-colors hover:text-[#e8d089]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-8 max-w-2xl"
          >
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase">
              Private Concierge · Contact Us
            </span>
            <h1 className="font-serif-luxury mt-4 text-5xl font-light text-white sm:text-6xl">
              Begin a{" "}
              <span className="italic text-[#e8d089]">Private Dialogue.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed font-light text-white/65">
              Whether acquiring a certified Type IIa solitaire or commissioning a
              bespoke high-jewelry piece, our senior gemologists welcome your
              inquiry.
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Salons Info */}
            <div className="space-y-5 lg:col-span-5">
              {SALONS.map((item, idx) => (
                <motion.div
                  key={item.city}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-[#0b0c10] p-6"
                >
                  <h2 className="font-serif-luxury text-2xl text-white">
                    {item.city}
                  </h2>
                  <div className="mt-4 space-y-2.5 text-xs font-light text-white/65">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
                      <span>{item.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
                      <span>{item.phone}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
                      <span>{item.email}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
                      <span>{item.hours}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Interactive Concierge Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-[#0b0c10] p-8 sm:p-10">
                {submitted ? (
                  <div className="flex flex-col items-center py-16 text-center">
                    <CheckCircle2 className="h-14 w-14 text-[#e8d089]" />
                    <h3 className="font-serif-luxury mt-5 text-4xl text-white">
                      Concierge Request Received
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed font-light text-white/65">
                      Thank you. Our {salon} director will respond within 2
                      business hours regarding{" "}
                      <span className="text-[#e8d089]">{topic}</span>. (Demo
                      Form)
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-8 rounded-full border border-white/15 px-6 py-2.5 text-xs tracking-widest text-white/80 uppercase hover:border-[#d4af37]"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.22em] text-white/50 uppercase">
                        Inquiry Nature
                      </label>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {INQUIRY_TOPICS.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTopic(t)}
                            className={`rounded-xl border px-4 py-2.5 text-left text-xs transition-colors ${
                              topic === t
                                ? "border-[#d4af37] bg-[#d4af37]/15 text-[#e8d089]"
                                : "border-white/10 bg-white/[0.02] text-white/65 hover:text-white"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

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

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                          Telephone (Optional)
                        </label>
                        <input
                          type="tel"
                          placeholder="+41 22 000 00 00"
                          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-[#d4af37] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                          Preferred Salon
                        </label>
                        <select
                          value={salon}
                          onChange={(e) => setSalon(e.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-[#0b0c10] px-4 py-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                        >
                          {SALONS.map((s) => (
                            <option key={s.city} value={s.city}>
                              {s.city}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                        Carat, Cut &amp; Bespoke Notes
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Share your preferred carat weight, diamond silhouette, or target viewing date..."
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-[#d4af37] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-gradient-to-r from-[#d4af37] to-[#f0d788] py-4 text-xs font-semibold tracking-[0.22em] text-[#050507] uppercase transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
                    >
                      Submit Private Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
