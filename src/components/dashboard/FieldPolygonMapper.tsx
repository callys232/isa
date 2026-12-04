"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";

interface Point {
  x: number; // 0..400 SVG space (each 10px = 25m -> 400px = 1,000m)
  y: number;
}

const METERS_PER_PX = 2.5; // 400px x 260px = 1000m x 650m canvas

export default function FieldPolygonMapper() {
  const [points, setPoints] = useState<Point[]>([
    { x: 70, y: 50 },
    { x: 290, y: 45 },
    { x: 320, y: 190 },
    { x: 90, y: 205 },
  ]);
  const [gpsStatus, setGpsStatus] = useState<string>("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("isa-field-polygon");
      if (saved) {
        const parsed = JSON.parse(saved) as Point[];
        if (Array.isArray(parsed) && parsed.length >= 3) setPoints(parsed);
      }
    } catch { /* noop */ }
  }, []);

  const savePoints = (next: Point[]) => {
    setPoints(next);
    try {
      localStorage.setItem("isa-field-polygon", JSON.stringify(next));
    } catch { /* noop */ }
  };

  // Shoelace formula -> square meters -> hectares
  const { hectares, acres, perimeterMeters } = useMemo(() => {
    if (points.length < 3) return { hectares: 0, acres: 0, perimeterMeters: 0 };
    let areaPx2 = 0;
    let perimPx = 0;
    for (let i = 0; i < points.length; i++) {
      const p1 = points[i];
      const p2 = points[(i + 1) % points.length];
      areaPx2 += p1.x * p2.y - p2.x * p1.y;
      perimPx += Math.hypot(p2.x - p1.x, p2.y - p1.y);
    }
    const areaSqM = (Math.abs(areaPx2) / 2) * METERS_PER_PX * METERS_PER_PX;
    const ha = areaSqM / 10000;
    return {
      hectares: Number(ha.toFixed(2)),
      acres: Number((ha * 2.471).toFixed(2)),
      perimeterMeters: Math.round(perimPx * METERS_PER_PX),
    };
  }, [points]);

  const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 400);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 260);
    savePoints([...points, { x, y }]);
  };

  const handleCaptureGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus("GPS not supported on this browser.");
      return;
    }
    setGpsStatus("Reading GPS coordinates…");
    navigator.geolocation.getCurrentPosition(
      pos => {
        setGpsStatus(
          `GPS locked: ${pos.coords.latitude.toFixed(4)}°N, ${pos.coords.longitude.toFixed(4)}°E`
        );
      },
      () => setGpsStatus("Location permission denied — tap map to add corners manually.")
    );
  };

  const recommendedKits = Math.max(1, Math.ceil(hectares / 10));

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-start justify-between gap-3 flex-wrap mb-4">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">🗺️ GIS Field Boundary &amp; Hectare Mapper</h2>
          <p className="text-xs text-gray-500">
            Tap corners on the grid (or lock GPS) to compute exact hectares and recommended ISA IoT kits.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCaptureGps}
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"
          >
            📍 Lock GPS
          </button>
          <button
            type="button"
            onClick={() => savePoints([])}
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200"
          >
            Clear
          </button>
        </div>
      </div>

      {gpsStatus && <p className="text-[11px] font-semibold text-blue-700 mb-3">{gpsStatus}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
        <div className="lg:col-span-2">
          <svg
            viewBox="0 0 400 260"
            onClick={handleCanvasClick}
            className="w-full h-56 rounded-2xl border-2 border-dashed border-emerald-300 bg-gradient-to-br from-emerald-950 via-green-900 to-emerald-900 cursor-crosshair"
          >
            {/* Subtle GIS Grid */}
            {[40, 80, 120, 160, 200, 240, 280, 320, 360].map(x => (
              <line key={`vx-${x}`} x1={x} y1={0} x2={x} y2={260} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            ))}
            {[40, 80, 120, 160, 200, 240].map(y => (
              <line key={`hy-${y}`} x1={0} y1={y} x2={400} y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            ))}

            {points.length >= 3 && (
              <polygon
                points={points.map(p => `${p.x},${p.y}`).join(" ")}
                fill="rgba(16, 185, 129, 0.35)"
                stroke="#34d399"
                strokeWidth="2.5"
              />
            )}

            {points.map((p, idx) => (
              <g key={`${p.x}-${p.y}-${idx}`}>
                <circle cx={p.x} cy={p.y} r="5" fill="#ffffff" stroke="#059669" strokeWidth="2" />
              </g>
            ))}
          </svg>
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200 space-y-3">
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-white rounded-xl p-2.5 border border-gray-100">
              <p className="text-[10px] text-gray-400 font-semibold">Mapped Area</p>
              <p className="text-lg font-extrabold text-emerald-700">{hectares} ha</p>
            </div>
            <div className="bg-white rounded-xl p-2.5 border border-gray-100">
              <p className="text-[10px] text-gray-400 font-semibold">Acres</p>
              <p className="text-lg font-extrabold text-gray-800">{acres} ac</p>
            </div>
          </div>
          <div className="text-xs text-gray-600 space-y-1">
            <div className="flex justify-between">
              <span>Perimeter:</span>
              <strong className="text-gray-900">{perimeterMeters} m</strong>
            </div>
            <div className="flex justify-between">
              <span>Vertices mapped:</span>
              <strong className="text-gray-900">{points.length}</strong>
            </div>
            <div className="flex justify-between">
              <span>Recommended IoT Kits:</span>
              <strong className="text-blue-700">{recommendedKits} units</strong>
            </div>
          </div>
          <Link
            href={`/checkout?plan=enterprise&hectares=${Math.max(20, Math.round(hectares))}&devices=${Math.max(3, recommendedKits)}`}
            className="block w-full text-center py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 transition-all"
          >
            Quote Plan for {hectares} ha →
          </Link>
        </div>
      </div>
    </div>
  );
}
