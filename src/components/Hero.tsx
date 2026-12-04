"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AnimatedBackground from "@/src/components/AnimatedBackground";
import { STANDPOINT_LIST } from "@/src/config/standpoints";
import { useStandpoint, useLocale } from "@/src/context/UserContext";

const PHRASES = [
  "Farm Smarter. Grow Faster.",
  "AI Crop Intelligence — On Demand",
  "Equipment Rental. Zero Commitment.",
  "Your Produce. Verified Buyers.",
  "Real-Time Farm Monitoring",
];

export default function Hero() {
  const { role, setRole, standpoint } = useStandpoint();
  const { t } = useLocale();
  const [text, setText]             = useState("");
  const [phraseIdx, setPhraseIdx]   = useState(0);
  const [charIdx, setCharIdx]       = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [dataSaver, setDataSaver]   = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g") {
      setDataSaver(true);
    }
  }, []);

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
    <section className="relative w-full min-h-[560px] sm:min-h-[620px] flex items-center justify-center text-center overflow-hidden py-12">
      {/* Background Video (skipped on Data Saver / 2G connections) */}
      <div className="absolute inset-0">
        {!dataSaver && (
          <video autoPlay loop muted playsInline preload="metadata" className="w-full h-full object-cover">
            <source src="/hero.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/75 via-blue-900/55 to-green-950/75" />
        <AnimatedBackground variant="green" density="light" speed="slow" opacity={0.35} />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 py-6">
        {/* Standpoint Selector Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-6" role="tablist" aria-label="Select your user standpoint">
          {STANDPOINT_LIST.map(sp => {
            const active = role === sp.id;
            return (
              <button
                key={sp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRole(sp.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border ${
                  active
                    ? "bg-white text-green-900 border-white shadow-lg scale-105"
                    : "bg-white/10 text-white/85 border-white/25 hover:bg-white/20 hover:text-white"
                }`}
              >
                {sp.emoji} {sp.label}
              </button>
            );
          })}
        </div>

        {/* Typewriter headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3 leading-tight
                       bg-gradient-to-r from-white via-green-200 to-emerald-300 bg-clip-text text-transparent">
          {text}<span className="border-r-2 border-green-400 animate-pulse ml-0.5" />
        </h1>

        {/* Standpoint-tailored value proposition */}
        <p className="text-sm sm:text-base font-semibold text-emerald-200 mb-2">
          {standpoint.emoji} {standpoint.headline}
        </p>
        <p className="text-xs sm:text-sm text-white/75 mb-2 max-w-xl mx-auto leading-relaxed">
          {standpoint.description}
        </p>
        <p className="text-[11px] text-emerald-100/80 mb-6 max-w-xl mx-auto">
          {t.heroTagline}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
          <Link href={standpoint.primaryCta.href}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-extrabold rounded-xl
                       hover:from-green-600 hover:to-emerald-600 hover:shadow-xl hover:shadow-green-500/30 hover:-translate-y-0.5
                       transition-all duration-200 shadow-lg text-sm">
            {standpoint.primaryCta.label} →
          </Link>
          <Link href={standpoint.secondaryCta.href}
            className="w-full sm:w-auto px-8 py-3.5 bg-white/15 backdrop-blur-sm text-white font-bold rounded-xl border border-white/30
                       hover:bg-white/25 hover:-translate-y-0.5 transition-all duration-200 text-sm">
            {standpoint.secondaryCta.label}
          </Link>
        </div>

        {/* Standpoint-relevant quick links */}
        <div className="flex flex-wrap justify-center gap-2">
          {standpoint.recommendedRoutes.map(btn => (
            <Link key={btn.href} href={btn.href}
              className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white/90 text-xs font-semibold rounded-full border border-white/20
                         hover:bg-white/20 hover:text-white transition-all duration-150">
              {btn.emoji} {btn.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
