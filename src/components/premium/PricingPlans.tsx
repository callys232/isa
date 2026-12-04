"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BillingCycle,
  PRICING_TIERS,
  ISA_IOT_DEVICES,
  calculateTierTotal,
  formatNaira,
  SEASON_MONTHS,
} from "@/src/config/pricing";
import { usePlan } from "@/src/context/UserContext";
import AgroBillableBuilder from "@/src/components/premium/AgroBillableBuilder";

export default function PricingPlans() {
  const { plan: activePlan } = usePlan();
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const [iotDevices, setIotDevices] = useState<Record<string, number>>({
    iot_pro: 1,
    enterprise: 3,
  });
  const [hectares, setHectares] = useState<number>(20);

  const adjustDevices = (tierId: string, min: number, delta: number) => {
    setIotDevices(prev => ({
      ...prev,
      [tierId]: Math.max(min, Math.min(50, (prev[tierId] ?? min) + delta)),
    }));
  };

  const adjustHectares = (delta: number) => {
    setHectares(prev => Math.max(20, Math.min(1000, prev + delta)));
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 py-14 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto text-center mb-10">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-green-100 text-green-700 mb-3">
          🌾 Built for Nigerian Farm Economics
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          Simple Plans. Rent Hardware Only When You Need It.
        </h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
          Selling on the Marketplace is <strong>always free</strong>. Upgrade for AI forecasting, or rent ISA hardware — Soil Texture kits, Fish Pond monitors, Geepee Tank &amp; Water Control systems, and Farm Rovers — with installation &amp; maintenance included.
        </p>

        {/* Billing Cycle Toggle */}
        <div className="mt-7 inline-flex items-center bg-white border border-gray-200 rounded-2xl p-1.5 shadow-sm">
          <button
            type="button"
            onClick={() => setCycle("monthly")}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
              cycle === "monthly"
                ? "bg-green-600 text-white shadow"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Monthly Billing
          </button>
          <button
            type="button"
            onClick={() => setCycle("seasonal")}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              cycle === "seasonal"
                ? "bg-green-600 text-white shadow"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Per-Harvest Season ({SEASON_MONTHS} mo)
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold">
              Save 15%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
        {PRICING_TIERS.map(tier => {
          const minDevices = tier.id === "enterprise" ? 3 : 1;
          const count = iotDevices[tier.id] ?? minDevices;
          const total = calculateTierTotal(tier, cycle, count, hectares);
          const isCurrentFree = tier.id === "free" && activePlan === "free";

          return (
            <div
              key={tier.id}
              className={`bg-white rounded-2xl shadow-lg border-2 ${tier.border} overflow-hidden flex flex-col justify-between transition-all hover:shadow-xl`}
            >
              <div>
                <div className={`bg-gradient-to-br ${tier.color} p-6 text-white`}>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h2 className="text-lg font-extrabold">{tier.name}</h2>
                    {tier.badge && (
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/20 text-white border border-white/25">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-white/80 text-xs mb-4 min-h-[32px]">{tier.tagline}</p>
                  <div className="text-3xl font-extrabold">
                    {formatNaira(total)}
                    <span className="text-xs font-normal text-white/75">
                      {total === 0 ? "" : cycle === "monthly" ? "/month" : `/${SEASON_MONTHS}mo season`}
                    </span>
                  </div>
                  {tier.includesIotDevice && (
                    <p className="text-[11px] text-white/85 mt-1 font-medium">
                      {tier.id === "enterprise"
                        ? `${hectares} ha · ${count} IoT devices + maintenance`
                        : `Includes ${count} IoT ${count === 1 ? "device" : "devices"} + maintenance`}
                    </p>
                  )}
                </div>

                {/* Incremental IoT Device & Farm Size Selector */}
                {tier.includesIotDevice && (
                  <div className="px-5 py-3 bg-blue-50/70 border-b border-blue-100 space-y-2.5">
                    {tier.baseHectares && (
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-bold text-gray-800">Farm Size (Hectares)</p>
                          <p className="text-[10px] text-gray-500">
                            +{formatNaira(cycle === "monthly" ? (tier.extraHectareMonthly ?? 0) : (tier.extraHectareSeasonal ?? 0))}/ha above {tier.baseHectares} ha
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => adjustHectares(-10)}
                            disabled={hectares <= 20}
                            className="w-7 h-7 rounded-lg border border-gray-300 bg-white text-gray-700 font-bold text-sm hover:bg-gray-100 disabled:opacity-40"
                            aria-label="Decrease farm size"
                          >
                            −
                          </button>
                          <span className="text-xs font-extrabold text-gray-900 w-10 text-center">{hectares}ha</span>
                          <button
                            type="button"
                            onClick={() => adjustHectares(10)}
                            className="w-7 h-7 rounded-lg border border-purple-300 bg-white text-purple-700 font-bold text-sm hover:bg-purple-50"
                            aria-label="Increase farm size"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-gray-800">ISA IoT Devices</p>
                        <p className="text-[10px] text-gray-500">
                          +{formatNaira(cycle === "monthly" ? (tier.extraDeviceMonthly ?? 0) : (tier.extraDeviceSeasonal ?? 0))} per extra device
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => adjustDevices(tier.id, minDevices, -1)}
                          disabled={count <= minDevices}
                          className="w-7 h-7 rounded-lg border border-gray-300 bg-white text-gray-700 font-bold text-sm hover:bg-gray-100 disabled:opacity-40"
                          aria-label="Remove IoT device"
                        >
                          −
                        </button>
                        <span className="text-sm font-extrabold text-gray-900 w-5 text-center">{count}</span>
                        <button
                          type="button"
                          onClick={() => adjustDevices(tier.id, minDevices, 1)}
                          className="w-7 h-7 rounded-lg border border-blue-300 bg-white text-blue-700 font-bold text-sm hover:bg-blue-50"
                          aria-label="Add IoT device"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <ul className="p-5 space-y-2.5 text-xs text-gray-700">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="text-green-600 font-bold shrink-0 mt-0.5">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 pt-0">
                {isCurrentFree ? (
                  <Link
                    href="/marketplace"
                    className="block w-full text-center px-5 py-3 rounded-xl bg-gray-100 text-gray-700 font-bold text-sm hover:bg-gray-200 transition-all"
                  >
                    Active Plan — Browse Marketplace
                  </Link>
                ) : (
                  <Link
                    href={`/checkout?plan=${tier.id}&cycle=${cycle}${tier.includesIotDevice ? `&devices=${count}` : ""}${tier.baseHectares ? `&hectares=${hectares}` : ""}`}
                    className={`block w-full text-center px-5 py-3 rounded-xl font-bold text-sm text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all bg-gradient-to-r ${tier.color}`}
                  >
                    {tier.ctaLabel} →
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Supported ISA Hardware Catalog */}
      <div className="max-w-7xl mx-auto mt-12">
        <div className="text-center mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
            Rented &amp; Maintained ISA Hardware Catalog
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Add any combination of devices to your farm — installation, SIM connectivity, and field maintenance included.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ISA_IOT_DEVICES.map(dev => (
            <div key={dev.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg hover:border-blue-300 transition-all flex flex-col">
              <div className="relative h-56 bg-gradient-to-br from-gray-50 to-slate-100 border-b border-gray-100">
                <Image
                  src={dev.image}
                  alt={dev.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <span className="absolute top-3 right-3 text-xs font-extrabold text-blue-700 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm border border-blue-100">
                  +{formatNaira(dev.monthlyAddon)}/mo
                </span>
                <span className="absolute top-3 left-3 text-xs font-bold text-gray-800 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm">
                  {dev.emoji} Install &amp; Maintenance Included
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-gray-900 text-lg mb-1">{dev.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">{dev.description}</p>

                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mb-2.5">
                    Tools Included in This Suite
                  </p>
                  <div className="space-y-2.5">
                    {dev.tools.map(tool => (
                      <div key={tool.name} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                        <p className="text-xs font-bold text-gray-800">✓ {tool.name}</p>
                        <p className="text-[11px] text-gray-500 mt-0.5 leading-relaxed">{tool.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-gray-500">Rented · Zero repair cost</span>
                  <Link
                    href={`/marketplace/rentals?q=${encodeURIComponent(dev.name.split(" ")[0])}`}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-all shadow-sm"
                  >
                    Rent This Kit →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Pay-As-You-Use Agro Billable Builder */}
      <AgroBillableBuilder />
    </section>
  );
}
