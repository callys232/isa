"use client";

import Link from "next/link";

const ACTIVE_RENTALS = [
  { id: "RNT-001", emoji: "🚜", name: "John Deere Tractor 75HP", provider: "AgroMech Services", end: "2026-05-22", daysLeft: 2, status: "active" },
  { id: "RNT-003", emoji: "💦", name: "Honda 20L Sprayer",        provider: "FarmGear Nigeria",  end: "2026-05-12", daysLeft: 0, status: "due-today" },
];

const SUGGESTIONS = [
  { emoji: "🛸", name: "Agricultural Drone",    reason: "Spraying season — save 90% chemicals", href: "/marketplace/rentals" },
  { emoji: "❄️", name: "Cold Room 2-Tonne",    reason: "Harvest in 14 days — prevent spoilage", href: "/marketplace/rentals" },
];

export default function RentalWidget() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h3 className="font-extrabold text-gray-800 flex items-center gap-2">
          🚜 Equipment Rentals
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-green-100 text-green-700 font-bold px-2.5 py-1 rounded-full">
            {ACTIVE_RENTALS.length} active
          </span>
          <Link href="/marketplace/rentals/my-rentals"
            className="text-xs text-blue-600 font-semibold hover:underline">
            View all
          </Link>
        </div>
      </div>

      {/* Active rentals */}
      {ACTIVE_RENTALS.length > 0 ? (
        <div className="divide-y divide-gray-50">
          {ACTIVE_RENTALS.map(r => (
            <div key={r.id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center text-2xl shadow-sm shrink-0">
                {r.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-800 text-sm truncate">{r.name}</div>
                <div className="text-xs text-gray-500">{r.provider}</div>
              </div>
              <div className="text-right shrink-0">
                <div className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  r.status === "due-today"
                    ? "bg-red-100 text-red-600 animate-pulse"
                    : "bg-green-100 text-green-700"
                }`}>
                  {r.status === "due-today" ? "Due Today" : `${r.daysLeft}d left`}
                </div>
                <div className="text-[10px] text-gray-400 mt-0.5">Until {r.end}</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="px-5 py-6 text-center">
          <span className="text-3xl block mb-2">🔧</span>
          <p className="text-sm text-gray-500">No active rentals</p>
        </div>
      )}

      {/* Suggested rentals */}
      <div className="border-t border-gray-100 px-5 py-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
          Suggested for your farm
        </p>
        <div className="space-y-2">
          {SUGGESTIONS.map(s => (
            <Link key={s.name} href={s.href}
              className="flex items-center gap-3 bg-gray-50 hover:bg-green-50 border border-gray-100 hover:border-green-200
                         rounded-xl px-3 py-2.5 transition-all duration-150 group hover:-translate-y-0.5 hover:shadow-sm">
              <span className="text-2xl group-hover:scale-110 transition-transform">{s.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-700 text-sm group-hover:text-green-700 transition-colors">{s.name}</div>
                <div className="text-[11px] text-gray-400">{s.reason}</div>
              </div>
              <span className="text-gray-300 group-hover:text-green-500 transition-colors text-sm">→</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="px-5 pb-4">
        <Link href="/marketplace/rentals"
          className="block w-full text-center py-2.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl
                     font-bold text-sm hover:from-green-700 hover:to-emerald-600 hover:shadow-md hover:-translate-y-0.5
                     transition-all duration-200 shadow-sm">
          Browse All Equipment →
        </Link>
      </div>
    </div>
  );
}
