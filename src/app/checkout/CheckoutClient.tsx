"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { usePlan } from "@/src/context/UserContext";

const PLANS = {
  premium: {
    name: "Premium",
    monthlyPrice: 20000,
    annualPrice: 192000,
    features: [
      "Unlimited AI crop advisory",
      "Price Forecaster (30/60/90-day)",
      "Yield Predictor + scenario modeling",
      "Unlimited invoices & PDF export",
      "Marketplace posting (unlimited listings)",
      "Equipment rental priority access",
      "Farm schedule — unlimited tasks",
      "Priority support (2h response)",
    ],
    color: "from-green-600 to-emerald-500",
    badge: "Most Popular",
  },
  enterprise: {
    name: "Enterprise",
    monthlyPrice: 75000,
    annualPrice: 720000,
    features: [
      "Everything in Premium",
      "Dedicated account manager",
      "White-label & API access",
      "Multi-farm management",
      "Custom AI model fine-tuning",
      "Equipment rental dashboard",
      "Cooperative / org billing",
      "SLA uptime guarantee",
    ],
    color: "from-indigo-600 to-violet-500",
    badge: "Enterprise",
  },
};

type PlanKey = keyof typeof PLANS;

export default function CheckoutClient() {
  const params = useSearchParams();
  const { setPlan } = usePlan();
  const planParam = (params.get("plan") ?? "premium") as PlanKey;
  const plan = PLANS[planParam] ?? PLANS.premium;

  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const [step, setStep] = useState<"review" | "payment" | "success">("review");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", name: "", phone: "" });

  const price = billing === "annual" ? plan.annualPrice : plan.monthlyPrice * 12;
  const monthly = billing === "annual" ? Math.round(plan.annualPrice / 12) : plan.monthlyPrice;
  const savings = plan.monthlyPrice * 12 - plan.annualPrice;

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handlePaystack = () => {
    setLoading(true);
    // Paystack integration stub — replace with real Paystack popup
    setTimeout(() => {
      setPlan("premium");
      setStep("success");
      setLoading(false);
    }, 2000);
  };

  useEffect(() => {
    // In production: load Paystack inline script
    // const script = document.createElement("script");
    // script.src = "https://js.paystack.co/v1/inline.js";
    // document.head.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <Link href="/premium" className="text-sm text-green-600 font-semibold hover:underline">← Back to Plans</Link>
          <h1 className="text-3xl font-extrabold text-gray-800 mt-3">Upgrade to {plan.name}</h1>
          <p className="text-gray-500 mt-1">Instant access · Cancel anytime · Secure via Paystack</p>
        </div>

        {step === "success" ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center max-w-lg mx-auto">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-5xl mx-auto mb-6">🎉</div>
            <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Welcome to Premium!</h2>
            <p className="text-gray-500 mb-8">Your account has been upgraded. All premium features are now unlocked.</p>
            <div className="space-y-3">
              <Link href="/dashboard"
                className="block w-full py-3.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-extrabold hover:from-green-700 hover:to-emerald-600 transition-all shadow-md hover:-translate-y-0.5">
                Go to Dashboard →
              </Link>
              <Link href="/marketplace/rentals"
                className="block w-full py-3.5 border-2 border-green-300 text-green-700 rounded-xl font-bold hover:bg-green-50 transition-all">
                Browse Equipment Rentals
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Order summary */}
            <div className="lg:col-span-2 space-y-5">
              {/* Plan card */}
              <div className={`bg-gradient-to-br ${plan.color} rounded-2xl p-6 text-white`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-extrabold text-lg">{plan.name} Plan</h3>
                  <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded-full">{plan.badge}</span>
                </div>

                {/* Billing toggle */}
                <div className="flex bg-white/10 rounded-xl p-1 mb-4">
                  {(["annual", "monthly"] as const).map(b => (
                    <button key={b} onClick={() => setBilling(b)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${billing === b ? "bg-white text-gray-800 shadow" : "text-white/70 hover:text-white"}`}>
                      {b === "annual" ? "Annual (Save 20%)" : "Monthly"}
                    </button>
                  ))}
                </div>

                <div className="text-3xl font-extrabold mb-0.5">
                  ₦{monthly.toLocaleString()}<span className="text-lg font-normal text-white/70">/mo</span>
                </div>
                {billing === "annual" && (
                  <p className="text-green-200 text-xs">Billed ₦{price.toLocaleString()}/year · Save ₦{savings.toLocaleString()}</p>
                )}
              </div>

              {/* Features */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <h4 className="font-bold text-gray-700 text-sm mb-3">What&apos;s included</h4>
                <ul className="space-y-2">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-green-500 font-bold shrink-0 mt-0.5">✓</span>{f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Trust */}
              <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                {["🔒 SSL Encrypted", "🏦 Paystack Secured", "↩️ 7-day refund", "📞 Priority support"].map(t => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>

            {/* Payment form */}
            <div className="lg:col-span-3 bg-white rounded-3xl shadow-lg p-8">
              {step === "review" && (
                <>
                  <h3 className="font-extrabold text-gray-800 text-lg mb-5">Your Details</h3>
                  <div className="space-y-4 mb-6">
                    {[
                      { k: "name",  label: "Full Name",    type: "text",  ph: "Emeka Nwosu" },
                      { k: "email", label: "Email",        type: "email", ph: "you@email.com" },
                      { k: "phone", label: "Phone Number", type: "tel",   ph: "+234 800 000 0000" },
                    ].map(({ k, label, type, ph }) => (
                      <div key={k}>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
                        <input type={type} placeholder={ph} required
                          value={form[k as keyof typeof form]} onChange={e => update(k, e.target.value)}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors" />
                      </div>
                    ))}
                  </div>

                  {/* Order total */}
                  <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{plan.name} Plan ({billing})</span>
                      <span>₦{price.toLocaleString()}</span>
                    </div>
                    {billing === "annual" && (
                      <div className="flex justify-between text-sm text-green-600 font-semibold">
                        <span>Annual discount (20%)</span>
                        <span>−₦{savings.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-extrabold text-gray-800 border-t pt-2">
                      <span>Total today</span>
                      <span>₦{price.toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => form.name && form.email && form.phone ? setStep("payment") : null}
                    className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-extrabold
                               hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5 active:scale-95
                               transition-all duration-200 shadow-md">
                    Continue to Payment →
                  </button>
                </>
              )}

              {step === "payment" && (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <button onClick={() => setStep("review")} className="text-gray-400 hover:text-gray-600 transition-colors">←</button>
                    <h3 className="font-extrabold text-gray-800 text-lg">Secure Payment</h3>
                  </div>

                  {/* Paystack stub — real integration would open Paystack popup */}
                  <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-6 text-center">
                    <div className="text-4xl mb-3">🏦</div>
                    <h4 className="font-bold text-blue-800 mb-1">Pay with Paystack</h4>
                    <p className="text-blue-600 text-sm mb-4">
                      Securely pay with your card, bank transfer, or USSD.<br />
                      Powered by Paystack — trusted by 200,000+ businesses.
                    </p>
                    <div className="flex justify-center gap-3 mb-4 text-xs text-blue-500">
                      {["💳 Visa / Mastercard", "🏦 Bank Transfer", "📱 USSD"].map(m => (
                        <span key={m} className="bg-white px-2 py-1 rounded-lg border border-blue-200">{m}</span>
                      ))}
                    </div>
                    <div className="text-sm font-bold text-blue-800">
                      {form.email} · ₦{price.toLocaleString()} ({billing})
                    </div>
                  </div>

                  <button onClick={handlePaystack} disabled={loading}
                    className={`w-full py-4 rounded-xl font-extrabold text-sm transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95
                      ${loading ? "bg-green-400 cursor-wait text-white" : "bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600"}`}>
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Processing payment…
                      </span>
                    ) : `🔒 Pay ₦${price.toLocaleString()} Securely`}
                  </button>
                  <p className="text-center text-xs text-gray-400 mt-3">
                    By paying you agree to our Terms of Service. 7-day money-back guarantee.
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
