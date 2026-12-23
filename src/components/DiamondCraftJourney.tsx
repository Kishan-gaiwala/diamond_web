"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useMotionValueEvent, useScroll } from "framer-motion";

const DiamondScrollCanvas = dynamic(
  () => import("@/components/DiamondScrollCanvas"),
  { ssr: false }
);

const CHAPTERS = [
  {
    id: 0,
    phase: "PHASE 01 · SARINE 3D MAPPING",
    title: "Scanning the Rough Crystal",
    telemetry: "TYPE IIa · 14.20 CT ROUGH · LASER TOMOGRAPHY",
    body: "Before a single cut is made, sub-micron laser tomography maps every internal crystal plane inside the raw octahedron—identifying the exact axis of pure light.",
  },
  {
    id: 1,
    phase: "PHASE 02 · PRECISION CLEAVING",
    title: "Shedding the Outer Matrix",
    telemetry: "CROWN 34.5° · PAVILION 40.75° · LASER CLEAVED",
    body: "Guided by mathematical proportions, the outer rough shell is cleaved away along natural grain lines to reveal the symmetrical 57-facet blueprint within.",
  },
  {
    id: 2,
    phase: "PHASE 03 · SCAIFE POLISHING",
    title: "Diamond-on-Diamond Craft",
    telemetry: "2,800 RPM SCAIFE · 0.05° TOLERANCE · 190 HOURS",
    body: "Because only diamond can polish diamond, each facet is pressed onto a spinning cast-iron scaife coated in diamond dust and olive oil until mirror-smooth.",
  },
  {
    id: 3,
    phase: "PHASE 04 · IDEAL BRILLIANCE",
    title: "Total Internal Reflection",
    telemetry: "RI 2.417 · TRIPLE EXCELLENT · HEARTS & ARROWS",
    body: "The finished stone erupts with spectral fire. Every ray entering the table bounces off opposing pavilion mirrors and returns directly to the observer.",
  },
];

export default function DiamondCraftJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [percent, setPercent] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    progressRef.current = latest;
    setPercent(Math.round(latest * 100));

    if (latest < 0.25) setActiveChapter(0);
    else if (latest < 0.52) setActiveChapter(1);
    else if (latest < 0.8) setActiveChapter(2);
    else setActiveChapter(3);
  });

  const current = CHAPTERS[activeChapter];

  return (
    <section
      id="craft-journey"
      ref={containerRef}
      className="relative h-[360vh] border-t border-white/10 bg-[#050507]"
    >
      {/* Sticky Full-Viewport 3D Stage */}
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        {/* Ambient Background Glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 right-[15%] h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#d4af37]/[0.07] blur-[150px]" />
        </div>

        <div className="relative z-10 mx-auto grid h-full w-full max-w-7xl grid-cols-1 items-center px-6 lg:grid-cols-12 lg:px-10">
          {/* Left Narrative & Progress Panel */}
          <div className="z-20 flex flex-col justify-center lg:col-span-5">
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase">
              Scroll to Transform · {percent}%
            </span>

            {/* Progress Track */}
            <div className="mt-3 h-[2px] w-full max-w-xs overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#d4af37] to-[#f5e1a4] transition-all duration-150"
                style={{ width: `${percent}%` }}
              />
            </div>

            <div className="mt-8">
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#e8d089] uppercase">
                {current.phase}
              </span>
              <h2 className="font-serif-luxury mt-3 text-4xl leading-[1.08] font-light text-white sm:text-5xl">
                {current.title}
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed font-light text-white/65">
                {current.body}
              </p>

              <div className="mt-6 inline-block rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] text-[#d4af37]">
                {current.telemetry}
              </div>
            </div>

            {/* Chapter Stepper Dots */}
            <div className="mt-10 flex items-center gap-3">
              {CHAPTERS.map((chap) => {
                const isActive = chap.id === activeChapter;
                return (
                  <div
                    key={chap.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive ? "w-10 bg-[#d4af37]" : "w-3 bg-white/20"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Big Scroll-Driven 3D Diamond */}
          <div className="relative h-[50vh] w-full lg:col-span-7 lg:h-[85vh]">
            <DiamondScrollCanvas progressRef={progressRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
