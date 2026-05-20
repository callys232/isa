"use client";

import Link from "next/link";
import { useProfile } from "@/src/context/UserContext";

const PLANS = [
  {
    id: "free", name: "Free", price: "₦0", period: "forever",
    color: "from-gray-600 to-gray-500",
    features: [
      "Basic AI crop advisory (5 queries/day)",
      "5 invoices per month",
      "Up to 5 farm schedule tasks",
      "Marketplace browsing",
      "Equipment rental browsing",
      "1 farm dashboard (read-only sensors)",
    ],
    missing: ["Price Forecaster", "Yield Predictor", "Marketplace posting", "Equipment rental booking", "Video uploads", "Priority support"],
  },
  {
    id: "premium", name: "Premium", price: "₦20,000", period: "/month",
    color: "from-green-600 to-emerald-500",
    badge: "Most Popular",
    features: [
      "Unlimited AI crop advisory",
      "Price Forecaster (30/60/90-day)",
      "Yield Predictor + scenario modeling",
      "Unlimited invoices & PDF export",
      "Marketplace posting (unlimited listings)",
      "Equipment rental booking priority",
      "Unlimited farm schedule tasks",
      "Full IoT sensor dashboard",
      "Video uploads (up to 20/month)",
      "Priority support (2h response)",
    ],
    missing: ["API access", "Multi-farm management", "White-label"],
  },
  {
    id: "enterprise", name: "Enterprise", price: "₦75,000", period: "/month",
    color: "from-indigo-600 to-violet-500",
    badge: "Enterprise",
    features: [
      "Everything in Premium",
      "Dedicated account manager",
      "API access for integrations",
      "Multi-farm management (unlimited)",
      "White-label option",
      "Cooperative / org billing",
      "SLA uptime guarantee (99.9%)",
      "Unlimited video uploads",
      "Custom AI model fine-tuning",
    ],
    missing: [],
  },
];

export default function PlanTab() {
  const { plan } = useProfile();
  const current = PLANS.find(p => p.id === plan) ?? PLANS[0];

  return (
    <div className="space-y-6">
      {/* Current plan banner */}
      <div className={`bg-gradient-to-br ${current.color} rounded-2xl p-6 text-white`}>
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-white/70 mb-1">Current Plan</div>
            <h2 className="text-3xl font-extrabold">{current.name}</h2>
            <div className="text-2xl font-bold mt-1">
              {current.price}<span className="text-base font-normal opacity-70">{current.period}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 items-end">
            <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full border border-white/30">
              ● Active
            </span>
            {plan !== "enterprise" && (
              <Link href="/checkout?plan=premium"
                className="px-5 py-2.5 bg-white text-gray-800 rounded-xl font-bold text-sm hover:bg-gray-100 transition-all shadow-lg hover:-translate-y-0.5">
                Upgrade Plan →
              </Link>
            )}
          </div>
        </div>

        {/* Current plan features */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {current.features.map(f => (
            <div key={f} className="flex items-center gap-2 text-sm text-white/90">
              <span className="text-green-300 font-bold shrink-0">✓</span>{f}
            </div>
          ))}
        </div>
      </div>

      {/* Upgrade options */}
      {plan !== "enterprise" && (
        <div>
          <h3 className="font-extrabold text-gray-800 text-lg mb-4">Upgrade Your Plan</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PLANS.filter(p => p.id !== plan && p.id !== "free").map(p => (
              <div key={p.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-green-200 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                <div className={`bg-gradient-to-br ${p.color} p-5 text-white`}>
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-extrabold text-lg">{p.name}</h4>
                    {p.badge && <span className="bg-white/20 text-white text-xs font-bold px-2 py-0.5 rounded-full">{p.badge}</span>}
                  </div>
                  <div className="text-2xl font-extrabold">{p.price}<span className="text-sm font-normal opacity-70">{p.period}</span></div>
                </div>
                <div className="p-5">
                  <ul className="space-y-2 mb-5">
                    {p.features.slice(0, 6).map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-green-500 shrink-0 mt-0.5 font-bold">✓</span>{f}
                      </li>
                    ))}
                    {p.features.length > 6 && (
                      <li className="text-xs text-gray-400">+{p.features.length - 6} more features</li>
                    )}
                  </ul>
                  <Link href={`/checkout?plan=${p.id}`}
                    className={`block w-full text-center py-3 rounded-xl font-extrabold text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5
                      bg-gradient-to-r ${p.color} text-white hover:opacity-90`}>
                    Upgrade to {p.name} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Missing features (what you unlock) */}
      {current.missing.length > 0 && (
        <div className="bg-gray-50 rounded-2xl border border-gray-200 p-5">
          <h4 className="font-bold text-gray-700 mb-3 text-sm">🔒 Unlock with Premium</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {current.missing.map(f => (
              <div key={f} className="flex items-center gap-2 text-sm text-gray-500">
                <span className="text-gray-300 font-bold">✗</span>{f}
              </div>
            ))}
          </div>
          <Link href="/checkout?plan=premium"
            className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-green-600 text-white rounded-xl font-bold text-sm hover:bg-green-700 transition-all shadow-md hover:-translate-y-0.5">
            Unlock All Features →
          </Link>
        </div>
      )}

      {/* Billing info */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h4 className="font-extrabold text-gray-800 mb-4">Billing & Subscription</h4>
        <div className="space-y-3 text-sm text-gray-600">
          {[
            ["Plan",         current.name],
            ["Status",       "Active ●"],
            ["Next billing", plan === "free" ? "—" : "2026-06-20"],
            ["Payment",      plan === "free" ? "—" : "Paystack — ****4521"],
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-500">{label}</span>
              <span className="font-semibold text-gray-800">{val}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-4">
          <Link href="/contact" className="text-xs text-green-600 font-semibold hover:underline">Manage billing →</Link>
          {plan !== "free" && <button className="text-xs text-red-500 hover:underline">Cancel subscription</button>}
        </div>
      </div>
    </div>
  );
}
