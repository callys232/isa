"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/src/context/UserContext";
import AnimatedBackground from "@/src/components/AnimatedBackground";
import { BRAND } from "@/src/config/brand";

interface GuestGateProps {
  feature: string;
  tagline: string;
  emoji: string;
  benefits: string[];
  children: React.ReactNode;
  /** Keep children mounted but hidden — for pages that still want to SSR */
  renderChildren?: boolean;
}

const SOCIAL_PROOF = BRAND.stats.slice(0, 3).map(s => ({
  emoji: s.emoji,
  stat: s.value,
  label: s.label,
}));

const TESTIMONIALS = BRAND.testimonials;

export default function GuestGate({
  feature, tagline, emoji, benefits, children, renderChildren = false,
}: GuestGateProps) {
  const { loggedIn } = useAuth();
  const [demoPreview, setDemoPreview] = useState(false);

  // Authenticated — render page as normal
  if (loggedIn) return <>{children}</>;

  // Instant Demo Preview — let farmers test before signing up
  if (demoPreview) {
    return (
      <div>
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 flex items-center justify-between gap-3 flex-wrap text-xs">
          <span className="text-amber-900 font-semibold">
            👁️ Demo Preview Mode — exploring <strong>{feature}</strong> with sample data.
          </span>
          <div className="flex items-center gap-2">
            <Link
              href="/signup"
              className="px-3 py-1 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-all"
            >
              Create Free Account →
            </Link>
            <button
              type="button"
              onClick={() => setDemoPreview(false)}
              className="px-2.5 py-1 text-amber-800 hover:underline font-semibold"
            >
              Exit Preview
            </button>
          </div>
        </div>
        {children}
      </div>
    );
  }

  // Guest — show branded interstitial
  return (
    <>
      {/* Hidden children for SSR/SEO if needed */}
      {renderChildren && <div className="sr-only">{children}</div>}

      <div className="min-h-screen flex flex-col lg:flex-row">

        {/* ── Left panel — feature showcase ── */}
        <div className="relative flex-1 flex flex-col justify-center px-8 py-14 overflow-hidden
                        bg-gradient-to-br from-green-800 via-green-700 to-emerald-700">
          <AnimatedBackground variant="green" density="light" speed="slow" opacity={0.25} />

          <div className="relative z-10 max-w-md mx-auto lg:mx-0">
            {/* Feature badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20
                            text-white text-xs font-bold px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse" />
              ISA Platform Feature
            </div>

            {/* Icon + name */}
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center
                              justify-center text-4xl border border-white/20 shadow-xl shrink-0">
                {emoji}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                {feature}
              </h1>
            </div>

            <p className="text-green-200 text-base leading-relaxed mb-8">{tagline}</p>

            {/* Benefits list */}
            <ul className="space-y-3 mb-10">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-400/30 border border-emerald-400/50
                                   flex items-center justify-center text-emerald-300 shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-green-100 text-sm">{b}</span>
                </li>
              ))}
            </ul>

            {/* Social proof stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {SOCIAL_PROOF.map(s => (
                <div key={s.label} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/15">
                  <div className="text-xl mb-1">{s.emoji}</div>
                  <div className="text-white font-extrabold text-lg">{s.stat}</div>
                  <div className="text-green-300 text-[10px] font-medium leading-tight">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Testimonial */}
            {(() => {
              const t = TESTIMONIALS[feature.length % TESTIMONIALS.length];
              return (
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/15">
                  <p className="text-green-100 text-sm italic leading-relaxed mb-3">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-400/30 flex items-center justify-center
                                    text-xs font-extrabold text-emerald-200">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-white text-xs font-bold">{t.name}</p>
                      <p className="text-green-400 text-[10px]">{t.role}</p>
                    </div>
                    <div className="ml-auto text-amber-400 text-xs">★★★★★</div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* ── Right panel — sign up form ── */}
        <div className="flex-1 flex items-center justify-center px-6 py-14 bg-gray-50">
          <div className="w-full max-w-sm">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-500 rounded-xl
                              flex items-center justify-center font-extrabold text-white text-sm shadow-md">
                ISA
              </div>
              <span className="text-xl font-extrabold text-gray-800">ISA Platform</span>
            </div>

            <h2 className="text-2xl font-extrabold text-gray-800 mb-1">
              Create your free account
            </h2>
            <p className="text-gray-500 text-sm mb-8">
              Access <span className="font-semibold text-green-700">{feature}</span> and every tool on ISA — free to start, no credit card needed.
            </p>

            {/* Primary CTA */}
            <Link href="/signup"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-extrabold text-sm
                         bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-lg
                         hover:from-green-700 hover:to-emerald-600 hover:shadow-xl hover:-translate-y-0.5
                         active:scale-95 transition-all duration-200 mb-3">
              🌱 Get Started Free — It&apos;s Free
            </Link>

            <Link href="/login"
              className="flex items-center justify-center w-full py-3.5 rounded-xl font-bold text-sm
                         border-2 border-gray-200 text-gray-700
                         hover:border-green-400 hover:text-green-700 hover:bg-green-50
                         active:scale-95 transition-all duration-200 mb-3">
              I already have an account — Log In
            </Link>

            <button
              type="button"
              onClick={() => {
                void fetch("/api/auth/session", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ name: "Demo Farmer", role: "farmer", plan: "free" }),
                }).catch(() => {});
                setDemoPreview(true);
              }}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-xs
                         bg-amber-50 text-amber-800 border border-amber-200
                         hover:bg-amber-100 transition-all mb-6"
            >
              👁️ Try Instant Demo Preview (No Sign-Up Needed)
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400 font-medium">or explore freely</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Free explore links */}
            <div className="grid grid-cols-2 gap-2 mb-8">
              {[
                { emoji: "🛒", label: "Browse Marketplace", href: "/marketplace" },
                { emoji: "🚜", label: "Browse Rentals",     href: "/marketplace/rentals" },
                { emoji: "🌿", label: "AI Hub & Advisor",   href: "/aiassistant" },
                { emoji: "📰", label: "Awareness Hub",      href: "/awareness" },
              ].map(a => (
                <Link key={a.href} href={a.href}
                  className="flex items-center gap-2 px-3 py-2.5 bg-white border border-gray-100 rounded-xl
                             hover:border-green-300 hover:bg-green-50 hover:-translate-y-0.5
                             transition-all duration-150 group shadow-sm">
                  <span className="text-lg group-hover:scale-110 transition-transform">{a.emoji}</span>
                  <span className="text-xs font-semibold text-gray-600 group-hover:text-green-700">{a.label}</span>
                </Link>
              ))}
            </div>

            {/* Trust strip */}
            <div className="flex flex-wrap justify-center gap-4 text-[11px] text-gray-400">
              {["🔒 256-bit encryption", "📵 No spam, ever", "↩️ Cancel anytime"].map(t => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
