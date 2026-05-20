"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AnimatedBackground from "@/src/components/AnimatedBackground";

const PHRASES = [
  "Farm Smarter. Grow Faster.",
  "AI Crop Intelligence — On Demand",
  "Equipment Rental. Zero Commitment.",
  "Your Produce. Global Buyers.",
  "Real-Time Farm Monitoring",
];


export default function Hero() {
  const [text, setText]               = useState("");
  const [phraseIdx, setPhraseIdx]     = useState(0);
  const [charIdx, setCharIdx]         = useState(0);
  const [isDeleting, setIsDeleting]   = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIdx];
    const speed   = isDeleting ? 40 : 85;
    const t = setTimeout(() => {
      if (!isDeleting && charIdx < current.length) {
        setText(current.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (isDeleting && charIdx > 0) {
        setText(current.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else if (!isDeleting && charIdx === current.length) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else {
        setIsDeleting(false);
        setPhraseIdx(i => (i + 1) % PHRASES.length);
      }
    }, speed);
    return () => clearTimeout(t);
  }, [charIdx, isDeleting, phraseIdx]);

  return (
    <section className="relative w-full h-[520px] sm:h-[580px] flex items-center justify-center text-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/70 via-blue-900/50 to-green-900/60" />
        <AnimatedBackground variant="green" density="light" speed="slow" opacity={0.35} />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-5 py-6">
        {/* Typewriter headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3 leading-tight
                       bg-gradient-to-r from-white via-green-200 to-emerald-300 bg-clip-text text-transparent">
          {text}<span className="border-r-2 border-green-400 animate-pulse ml-0.5" />
        </h1>

        <p className="text-sm sm:text-base text-white/75 mb-6 max-w-lg mx-auto leading-relaxed">
          ISA gives every farmer access to intelligent tools once reserved for large agribusinesses — crop intelligence, equipment on demand, verified markets, and real-time farm monitoring.
        </p>

        {/* CTA buttons — mobile-first full width */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
          <Link href="/signup"
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-extrabold rounded-xl
                       hover:from-green-600 hover:to-emerald-600 hover:shadow-xl hover:shadow-green-500/30 hover:-translate-y-0.5
                       transition-all duration-200 shadow-lg text-sm">
            Get Started Free →
          </Link>
          <Link href="/marketplace/rentals"
            className="w-full sm:w-auto px-8 py-3.5 bg-white/15 backdrop-blur-sm text-white font-bold rounded-xl border border-white/30
                       hover:bg-white/25 hover:-translate-y-0.5 transition-all duration-200 text-sm">
            Browse Equipment Rentals
          </Link>
        </div>

        {/* Feature quick links */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {[
            { href:"/marketplace",         label:"🛒 Marketplace" },
            { href:"/ai-advisor",          label:"🤖 AI Advisor" },
            { href:"/marketplace/rentals", label:"🚜 Rentals" },
            { href:"/dashboard",           label:"📡 Dashboard" },
            { href:"/invoice",             label:"📄 Invoice" },
          ].map(btn => (
            <Link key={btn.href} href={btn.href}
              className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white/90 text-xs font-semibold rounded-full border border-white/20
                         hover:bg-white/20 hover:text-white transition-all duration-150">
              {btn.label}
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
