"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface TraceBatch {
  batchId: string;
  crop: string;
  seedLot: string;
  fieldZone: string;
  harvestKg: number;
  status: "Growing" | "Harvested" | "Sold / Invoiced";
  updatedAt: string;
}

const INITIAL_BATCHES: TraceBatch[] = [
  {
    batchId: "ISA-2026-MZ01",
    crop: "White Maize (Oba Super 6)",
    seedLot: "LOT-KN-8841",
    fieldZone: "Maize Block A · Soil Kit #1",
    harvestKg: 4200,
    status: "Harvested",
    updatedAt: "2026-11-28",
  },
  {
    batchId: "ISA-2026-CF04",
    crop: "Clarias Catfish (Table Size)",
    seedLot: "JUV-OY-209",
    fieldZone: "Catfish Pond B · Pond Monitor #1",
    harvestKg: 1350,
    status: "Sold / Invoiced",
    updatedAt: "2026-12-01",
  },
];

export default function BatchTraceability() {
  const [batches, setBatches] = useState<TraceBatch[]>(INITIAL_BATCHES);
  const [crop, setCrop] = useState("");
  const [seedLot, setSeedLot] = useState("");
  const [harvestKg, setHarvestKg] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("isa-trace-batches");
      if (saved) {
        const parsed = JSON.parse(saved) as TraceBatch[];
        if (Array.isArray(parsed) && parsed.length > 0) setBatches(parsed);
      }
    } catch { /* noop */ }
  }, []);

  const addBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crop.trim() || !seedLot.trim()) return;
    const next: TraceBatch = {
      batchId: `ISA-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      crop: crop.trim(),
      seedLot: seedLot.trim(),
      fieldZone: "Mapped Field Zone",
      harvestKg: Number(harvestKg) || 0,
      status: Number(harvestKg) > 0 ? "Harvested" : "Growing",
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    const updated = [next, ...batches];
    setBatches(updated);
    try {
      localStorage.setItem("isa-trace-batches", JSON.stringify(updated));
    } catch { /* noop */ }
    setCrop("");
    setSeedLot("");
    setHarvestKg("");
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">🧾 Seed-to-Sale Batch Traceability</h2>
          <p className="text-xs text-gray-500">
            Bankable &amp; export-ready batch passports linking seed lot, field telemetry, harvest weight, and invoices.
          </p>
        </div>
        <Link href="/invoice" className="text-xs font-bold text-indigo-600 hover:underline">
          Open Invoice Manager →
        </Link>
      </div>

      {/* Quick Add Batch (Offline-Ready) */}
      <form onSubmit={addBatch} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 mb-5">
        <input
          value={crop}
          onChange={e => setCrop(e.target.value)}
          placeholder="Crop / Fish (e.g. Yam Tubers)"
          className="px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <input
          value={seedLot}
          onChange={e => setSeedLot(e.target.value)}
          placeholder="Seed / Fingerling Lot ID"
          className="px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <input
          type="number"
          min={0}
          value={harvestKg}
          onChange={e => setHarvestKg(e.target.value)}
          placeholder="Harvest Weight (kg)"
          className="px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-green-600 text-white rounded-xl text-xs font-extrabold hover:bg-green-700 transition-all"
        >
          + Log Batch Passport
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {batches.map(b => (
          <div key={b.batchId} className="rounded-xl border border-gray-200 p-4 bg-gray-50/50 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-[11px] font-mono font-extrabold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                  {b.batchId}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                  {b.status}
                </span>
              </div>
              <p className="text-sm font-extrabold text-gray-900 truncate">{b.crop}</p>
              <p className="text-[11px] text-gray-500 truncate">
                Lot: {b.seedLot} · {b.fieldZone}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-extrabold text-gray-900">{b.harvestKg.toLocaleString()} kg</p>
              <p className="text-[10px] text-gray-400">{b.updatedAt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
