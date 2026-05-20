"use client";

import { useState } from "react";
import Link from "next/link";
import LocationSelector, { LocationValue } from "@/src/forms/LocationSelector";

const TOPICS = [
  "Enterprise / Partnership",
  "Equipment Rental Inquiry",
  "Technical Support",
  "Billing & Payments",
  "Media & Press",
  "General Question",
];

const CHANNELS = [
  { emoji: "📧", label: "Email",     value: "hello@isa-platform.ng" },
  { emoji: "📱", label: "WhatsApp",  value: "+234 800 ISA FARM" },
  { emoji: "🐦", label: "Twitter",   value: "@ISAPlatformNG" },
  { emoji: "📍", label: "Address",   value: "Lagos, Nigeria (Remote-first)" },
];

export default function ContactClient() {
  const [location, setLocation] = useState<LocationValue>({ country: "", countryCode: "", state: "", city: "", display: "" });
  const [form, setForm] = useState({ name: "", email: "", phone: "", topic: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setSubmitted(true); setLoading(false); }, 1200);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-600 py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">Get in Touch</h1>
          <p className="text-green-200 text-lg">Enterprise sales, support, partnerships — we respond within 2 business hours.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact channels */}
        <div className="space-y-4">
          <h2 className="font-extrabold text-gray-800 text-lg mb-4">Contact Channels</h2>
          {CHANNELS.map(ch => (
            <div key={ch.label}
              className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:shadow-md hover:border-green-200 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{ch.emoji}</span>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{ch.label}</div>
                  <div className="text-sm font-bold text-gray-800">{ch.value}</div>
                </div>
              </div>
            </div>
          ))}

          <div className="bg-gradient-to-br from-green-700 to-emerald-600 rounded-2xl p-5 text-white mt-6">
            <h3 className="font-extrabold mb-2">Enterprise Plan</h3>
            <p className="text-green-200 text-sm mb-4">Custom pricing for cooperatives, banks, and agri-businesses. Includes dedicated account manager, API access, and white-labelling.</p>
            <Link href="/premium"
              className="block text-center bg-white text-green-700 rounded-xl py-2 font-bold text-sm hover:bg-green-50 transition-all">
              View All Plans →
            </Link>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          {submitted ? (
            <div className="bg-white rounded-3xl shadow-lg p-12 text-center h-full flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mb-4">✅</div>
              <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Message Sent!</h2>
              <p className="text-gray-500 mb-6">We&apos;ll respond to <strong>{form.email}</strong> within 2 business hours.</p>
              <button onClick={() => { setSubmitted(false); setForm({ name:"",email:"",phone:"",topic:"",message:"" }); }}
                className="px-6 py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:border-gray-400 transition-all">
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-lg p-8 space-y-5">
              <h2 className="font-extrabold text-gray-800 text-xl">Send a Message</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { k: "name",  label: "Full Name",     type: "text",  ph: "Emeka Nwosu" },
                  { k: "email", label: "Email Address", type: "email", ph: "you@company.com" },
                  { k: "phone", label: "Phone / WhatsApp (optional)", type: "tel", ph: "+234 800 000 0000" },
                ].map(({ k, label, type, ph }) => (
                  <div key={k} className={k === "phone" ? "sm:col-span-2" : ""}>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
                    <input type={type} placeholder={ph} required={k !== "phone"}
                      value={form[k as keyof typeof form]} onChange={e => update(k, e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors" />
                  </div>
                ))}
              </div>

              <LocationSelector
                label="Your Location (optional)"
                value={location}
                onChange={setLocation}
              />

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Topic</label>
                <select required value={form.topic} onChange={e => update("topic", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors bg-white">
                  <option value="">Select a topic...</option>
                  {TOPICS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Message</label>
                <textarea required rows={5} value={form.message} onChange={e => update("message", e.target.value)}
                  placeholder="Tell us how we can help..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors resize-none" />
              </div>

              <button type="submit" disabled={loading}
                className={`w-full py-4 rounded-xl font-extrabold text-sm transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95
                  ${loading ? "bg-green-400 cursor-wait text-white" : "bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600"}`}>
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending…
                  </span>
                ) : "Send Message →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
