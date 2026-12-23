"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Diamond } from "lucide-react";

const NAV_LINKS = [
  { label: "All Cuts (3D)", href: "/diamonds" },
  { label: "Craft Journey", href: "/#craft-journey" },
  { label: "Heritage", href: "/#heritage" },
  { label: "Collection", href: "/#collection" },
  { label: "Atelier", href: "/#atelier" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-[#050507]/80 py-3.5 backdrop-blur-xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand Crest */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 transition-colors group-hover:border-[#d4af37]">
            <Diamond className="h-4 w-4 text-[#e8d089]" strokeWidth={1.5} />
          </div>
          <div className="flex flex-col">
            <span className="font-serif-luxury text-lg tracking-[0.26em] text-white">
              AURELIA &amp; CO.
            </span>
            <span className="font-mono text-[9px] tracking-[0.32em] text-[#d4af37]/80 uppercase">
              Antwerp · Est. 1928
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-[0.2em] text-white/70 uppercase transition-colors hover:text-[#e8d089]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link
          href="/#consultation"
          className="rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 px-5 py-2 text-[11px] font-medium tracking-[0.2em] text-[#e8d089] uppercase transition-all hover:border-[#e8d089] hover:bg-[#d4af37] hover:text-[#050507]"
        >
          Private Viewing
        </Link>
      </div>
    </motion.header>
  );
}
