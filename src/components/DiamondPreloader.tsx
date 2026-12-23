"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function DiamondPreloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050507] px-6 select-none will-change-[opacity,transform]"
        >
          {/* Static Ambient Gold Glow (avoids blur animation repaints) */}
          <div
            className="pointer-events-none absolute h-80 w-80 rounded-full opacity-60"
            style={{
              background:
                "radial-gradient(circle, rgba(212,175,55,0.18) 0%, rgba(5,5,7,0) 70%)",
            }}
          />

          {/* Smooth GPU-Friendly SVG Diamond Facet Drawing */}
          <div className="relative flex items-center justify-center">
            <svg
              viewBox="0 0 180 140"
              className="h-28 w-36 overflow-visible sm:h-32 sm:w-40"
              fill="none"
            >
              <motion.polygon
                points="48,22 132,22 162,56 90,126 18,56"
                stroke="#e8d089"
                strokeWidth="1.5"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.line
                x1="18"
                y1="56"
                x2="162"
                y2="56"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth="1.1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.25, ease: "easeOut" }}
              />
              <motion.path
                d="M 48 22 L 62 56 L 90 126 L 118 56 L 132 22 M 62 56 L 90 22 L 118 56"
                stroke="rgba(232,208,137,0.7)"
                strokeWidth="1.1"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.3, ease: "easeOut" }}
              />
            </svg>
          </div>

          {/* Maison Wordmark Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
            className="mt-6 text-center"
          >
            <div className="font-serif-luxury text-2xl tracking-[0.38em] text-white sm:text-3xl">
              AURELIA &amp; CO.
            </div>
            <div className="mt-2 font-mono text-[10px] tracking-[0.34em] text-[#d4af37]/80 uppercase">
              Antwerp · Geneva · New York
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
