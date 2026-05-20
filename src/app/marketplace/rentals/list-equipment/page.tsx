"use client";

import { useState } from "react";
import Link from "next/link";
import LocationSelector, { LocationValue } from "@/src/forms/LocationSelector";

const CATEGORIES = [
  "Tractor", "Power Tiller", "Combine Harvester", "Sprayer (Knapsack)",
  "Boom Sprayer", "Agricultural Drone", "Drip Irrigation Kit", "Solar Water Pump",
  "Grain Thresher", "Processing Machine", "Cold Room Storage", "Planting Machine",
  "Farm Truck (Open-bed)", "Refrigerated Truck", "Pickup Truck", "Other",
];

const STEPS = ["Your Info", "Equipment Details", "Pricing", "Review & Submit"];

export default function ListEquipmentPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [location, setLocation] = useState<LocationValue>({ country: "", countryCode: "", state: "", city: "", display: "" });
  const [form, setForm] = useState({
    name: "", company: "", phone: "", email: "", state: "",
    category: "", title: "", description: "", availableUnits: "1",
    dailyRate: "", weeklyRate: "", monthlyRate: "", purchasePrice: "",
    deposit: "", deliveryAvailable: false, operatorIncluded: false,
    minDays: "1", maxDays: "90",
  });

  const update = (k: string, v: string | boolean) => setForm(f => ({ ...f, [k]: v }));


  const inp = "w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors bg-white";

  const handleSubmit = () => {
    setTimeout(() => setSubmitted(true), 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Listing Submitted!</h2>
          <p className="text-gray-500 mb-2">Your equipment listing is under review. We verify all providers within <strong>24 hours</strong>.</p>
          <p className="text-sm text-gray-400 mb-6">You&apos;ll receive a WhatsApp/email confirmation once approved.</p>
          <div className="space-y-3">
            <Link href="/marketplace/rentals" className="block w-full py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-md">Browse Marketplace</Link>
            <button onClick={() => { setSubmitted(false); setStep(0); }} className="block w-full py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:border-gray-400 transition-all">List Another</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-green-800 to-emerald-700 py-10 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold text-white mb-2">List Your Equipment</h1>
          <p className="text-green-200">Join 200+ verified providers earning rental income on ISA. Free to list — we earn only when you do.</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0
                ${i < step ? "bg-green-500 text-white" : i === step ? "bg-green-600 text-white shadow-lg ring-4 ring-green-200" : "bg-gray-200 text-gray-500"}`}>
                {i < step ? "✓" : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 ${i < step ? "bg-green-500" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>
        <p className="text-sm font-semibold text-gray-600 mb-6">{STEPS[step]}</p>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
          {step === 0 && (
            <>
              <h3 className="font-extrabold text-gray-800">Your Information</h3>
              {[
                { k:"name", label:"Full Name / Business Name", ph:"AgroMech Services" },
                { k:"company", label:"Company (optional)", ph:"Ltd, Co-operative, etc." },
                { k:"phone", label:"WhatsApp / Phone", ph:"+234 800 000 0000" },
                { k:"email", label:"Email Address", ph:"you@company.com" },
              ].map(({ k, label, ph }) => (
                <div key={k}>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
                  <input placeholder={ph} value={form[k as keyof typeof form] as string} onChange={e => update(k, e.target.value)} className={inp} />
                </div>
              ))}
              <LocationSelector
                label="Location / State of Operation"
                required
                value={location}
                onChange={setLocation}
              />
            </>
          )}

          {step === 1 && (
            <>
              <h3 className="font-extrabold text-gray-800">Equipment Details</h3>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Category</label>
                <select value={form.category} onChange={e => update("category", e.target.value)} className={inp}>
                  <option value="">Select category...</option>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Listing Title</label>
                <input placeholder="e.g. John Deere 75HP 4WD Tractor — with Disc Plough" value={form.title} onChange={e => update("title", e.target.value)} className={inp} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <textarea rows={4} placeholder="Describe the equipment — condition, specs, what&apos;s included, ideal use cases..." value={form.description} onChange={e => update("description", e.target.value)}
                  className={`${inp} resize-none`} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Available Units</label>
                  <input type="number" min="1" value={form.availableUnits} onChange={e => update("availableUnits", e.target.value)} className={inp} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Min Rental (days)</label>
                  <input type="number" min="1" value={form.minDays} onChange={e => update("minDays", e.target.value)} className={inp} />
                </div>
              </div>
              <div className="flex gap-4">
                {[
                  { k:"deliveryAvailable", label:"Delivery available" },
                  { k:"operatorIncluded",  label:"Operator included" },
                ].map(({ k, label }) => (
                  <label key={k} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form[k as keyof typeof form] as boolean}
                      onChange={e => update(k, e.target.checked)}
                      className="w-4 h-4 rounded accent-green-600" />
                    <span className="text-sm font-medium text-gray-700">{label}</span>
                  </label>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3 className="font-extrabold text-gray-800">Set Your Pricing</h3>
              <p className="text-xs text-gray-400">ISA earns 8–12% commission per transaction. You receive the rest instantly.</p>
              {[
                { k:"dailyRate",     label:"Daily Rental Rate (₦)",   ph:"85000" },
                { k:"weeklyRate",    label:"Weekly Rate (₦)",          ph:"450000" },
                { k:"monthlyRate",   label:"Monthly Rate (₦)",         ph:"1400000" },
                { k:"purchasePrice", label:"Outright Purchase Price (₦, optional)", ph:"18500000" },
                { k:"deposit",       label:"Refundable Deposit (₦)",   ph:"200000" },
              ].map(({ k, label, ph }) => (
                <div key={k}>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
                  <input type="number" placeholder={ph} value={form[k as keyof typeof form] as string} onChange={e => update(k, e.target.value)} className={inp} />
                </div>
              ))}
            </>
          )}

          {step === 3 && (
            <>
              <h3 className="font-extrabold text-gray-800">Review & Submit</h3>
              <div className="space-y-3 text-sm">
                {[
                  ["Provider", form.name || form.company],
                  ["Category", form.category],
                  ["Title", form.title],
                  ["Location", location.display || "Not set"],
                  ["Daily Rate", form.dailyRate ? `₦${parseInt(form.dailyRate).toLocaleString()}` : "-"],
                  ["Deposit", form.deposit ? `₦${parseInt(form.deposit).toLocaleString()}` : "-"],
                  ["Delivery", form.deliveryAvailable ? "Yes" : "No"],
                  ["Operator", form.operatorIncluded ? "Included" : "Not included"],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-500">{label}</span>
                    <span className="font-semibold text-gray-800">{val}</span>
                  </div>
                ))}
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-xs text-green-700 mt-2">
                ✅ By submitting you agree to ISA&apos;s Provider Terms. Listings go live within 24h after verification.
              </div>
            </>
          )}
        </div>

        {/* Nav buttons */}
        <div className="flex gap-3 mt-6">
          {step > 0 && (
            <button onClick={() => setStep(s => s - 1)}
              className="px-6 py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:border-gray-400 transition-all">
              ← Back
            </button>
          )}
          {step < STEPS.length - 1 ? (
            <button onClick={() => setStep(s => s + 1)}
              className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-extrabold hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5 transition-all shadow-md">
              Continue →
            </button>
          ) : (
            <button onClick={handleSubmit}
              className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-extrabold hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5 transition-all shadow-md">
              🚀 Submit Listing
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
