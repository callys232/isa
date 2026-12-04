"use client";

import { useEffect, useState } from "react";
import type { IotDeviceRecord } from "@/src/lib/iotStore";

const TYPE_EMOJI: Record<string, string> = {
  soil_texture: "🌱",
  fish_pond:    "🐟",
  water_geepee: "🚰",
  farm_rover:   "🤖",
};

export default function LiveIotControlPanel() {
  const [devices, setDevices] = useState<IotDeviceRecord[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadDevices = async () => {
    try {
      const res = await fetch("/api/iot/ingest");
      const data = await res.json();
      if (data?.ok && Array.isArray(data.devices)) {
        setDevices(data.devices);
      }
    } catch { /* offline fallback handled by state */ }
  };

  useEffect(() => {
    void loadDevices();
  }, []);

  const toggleRelay = async (dev: IotDeviceRecord) => {
    const nextState = dev.relayState === "ON" ? "OFF" : "ON";
    setBusyId(dev.deviceId);
    try {
      const res = await fetch("/api/iot/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deviceId: dev.deviceId, relayState: nextState }),
      });
      const data = await res.json();
      if (data?.ok && data.device) {
        setDevices(prev => prev.map(d => (d.deviceId === dev.deviceId ? data.device : d)));
      }
    } finally {
      setBusyId(null);
    }
  };

  if (devices.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">🔌 Live ISA Hardware &amp; Pump Control</h2>
          <p className="text-xs text-gray-500">
            Connected via <code className="bg-gray-100 px-1.5 py-0.5 rounded">/api/iot/ingest</code> — Soil, Fish Ponds, Geepee Tank &amp; Farm Rover.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadDevices()}
          className="text-xs font-bold px-3 py-1.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50"
        >
          ↻ Refresh Telemetry
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {devices.map(dev => (
          <div
            key={dev.deviceId}
            className={`rounded-2xl border p-4 flex flex-col justify-between ${
              dev.alert ? "border-red-300 bg-red-50/40" : "border-gray-200 bg-gray-50/50"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{TYPE_EMOJI[dev.type] ?? "📡"}</span>
                <div className="flex items-center gap-1">
                  {dev.commandStatus && dev.commandStatus !== "ACKNOWLEDGED" && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      {dev.commandStatus}
                    </span>
                  )}
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      dev.online ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    }`}
                  >
                    {dev.online ? "● Online" : "○ Stale / Offline"}
                  </span>
                </div>
              </div>
              <h3 className="font-extrabold text-sm text-gray-900">{dev.name}</h3>
              <p className="text-[11px] text-gray-500 mb-3">{dev.zone}</p>

              <div className="space-y-1 text-xs mb-3">
                {Object.entries(dev.metrics).map(([k, v]) => (
                  <div key={k} className="flex justify-between text-gray-700">
                    <span className="text-gray-500 capitalize">{k.replace(/([A-Z])/g, " $1")}</span>
                    <span className="font-bold text-gray-900">{String(v)}</span>
                  </div>
                ))}
              </div>

              {dev.alert && (
                <p className="text-[11px] font-bold text-red-700 bg-red-100 rounded-lg p-2 mb-3">
                  {dev.alert}
                </p>
              )}
            </div>

            {dev.relayState && (
              <button
                type="button"
                disabled={busyId === dev.deviceId}
                onClick={() => void toggleRelay(dev)}
                className={`w-full py-2 rounded-xl text-xs font-extrabold transition-all ${
                  dev.relayState === "ON"
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
              >
                {busyId === dev.deviceId
                  ? "Updating…"
                  : `Pump / Valve: ${dev.relayState} (Tap to ${dev.relayState === "ON" ? "Turn OFF" : "Turn ON"})`}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
