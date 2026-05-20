import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found — ISA Platform",
  robots: { index: false, follow: false },
};

const QUICK_LINKS = [
  { emoji: "🛒", label: "Marketplace",      href: "/marketplace" },
  { emoji: "🚜", label: "Equipment Rental", href: "/marketplace/rentals" },
  { emoji: "📊", label: "Dashboard",        href: "/dashboard" },
  { emoji: "🤖", label: "AI Hub",           href: "/aiassistant" },
  { emoji: "🌿", label: "AI Advisor",       href: "/ai-advisor" },
  { emoji: "📅", label: "Schedule",         href: "/schedule" },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-16">
      {/* Animated illustration */}
      <div className="relative mb-8">
        <div className="w-36 h-36 bg-gradient-to-br from-green-100 to-emerald-200 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-7xl" style={{ animation: "float 3s ease-in-out infinite" }}>🌾</span>
        </div>
        <div className="absolute -top-2 -right-2 w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center text-xl shadow-md">
          ?
        </div>
      </div>

      {/* Text */}
      <div className="text-center mb-10 max-w-md">
        <h1 className="text-6xl font-extrabold text-gray-800 mb-2">404</h1>
        <h2 className="text-2xl font-bold text-gray-700 mb-3">Field Not Found</h2>
        <p className="text-gray-500 text-base leading-relaxed">
          Looks like this page got lost on the farm. Let&apos;s get you back to
          something useful.
        </p>
      </div>

      {/* CTA */}
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        <Link
          href="/"
          className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-bold
                     hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5
                     transition-all duration-200 shadow-md"
        >
          ← Go Home
        </Link>
        <Link
          href="/marketplace"
          className="px-6 py-3 border-2 border-green-300 text-green-700 rounded-xl font-bold
                     hover:bg-green-50 hover:border-green-500 hover:-translate-y-0.5
                     transition-all duration-200"
        >
          Browse Marketplace
        </Link>
      </div>

      {/* Quick links grid */}
      <div className="w-full max-w-lg">
        <p className="text-xs text-gray-400 text-center font-semibold uppercase tracking-wide mb-4">
          Or jump to
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-2.5 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm
                         hover:border-green-300 hover:bg-green-50 hover:-translate-y-0.5 hover:shadow-md
                         transition-all duration-200 group"
            >
              <span className="text-xl group-hover:scale-110 transition-transform">{link.emoji}</span>
              <span className="text-sm font-semibold text-gray-700 group-hover:text-green-700">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
