"use client";

import { useState } from "react";
import Link from "next/link";
import { usePlan } from "@/src/context/UserContext";

type RentalStatus = "active" | "pending" | "completed" | "cancelled";

interface MyRental {
  id: string;
  implement: string;
  emoji: string;
  provider: string;
  startDate: string;
  endDate: string;
  period: string;
  totalPaid: number;
  deposit: number;
  status: RentalStatus;
  rating?: number;
  reviewLeft: boolean;
}

const MOCK_RENTALS: MyRental[] = [
  { id: "RNT-001", implement: "John Deere 4WD Tractor 75HP", emoji: "🚜", provider: "AgroMech Services Ltd", startDate: "2026-05-01", endDate: "2026-05-03", period: "3 days", totalPaid: 255000, deposit: 200000, status: "active", reviewLeft: false },
  { id: "RNT-002", implement: "5-Tonne Open-Bed Truck", emoji: "🚛", provider: "AgroHaul Logistics", startDate: "2026-04-28", endDate: "2026-04-28", period: "1 day", totalPaid: 55000, deposit: 100000, status: "completed", rating: 5, reviewLeft: true },
  { id: "RNT-003", implement: "Honda 20L Motorized Sprayer", emoji: "💦", provider: "FarmGear Nigeria", startDate: "2026-05-10", endDate: "2026-05-12", period: "3 days", totalPaid: 24000, deposit: 20000, status: "pending", reviewLeft: false },
  { id: "RNT-004", implement: "Agricultural Drone 10L", emoji: "🛸", provider: "TechFarm Solutions", startDate: "2026-04-15", endDate: "2026-04-15", period: "1 day", totalPaid: 45000, deposit: 100000, status: "completed", rating: 4, reviewLeft: true },
];

const STATUS_STYLES: Record<RentalStatus, string> = {
  active:    "bg-green-100 text-green-700 border-green-200",
  pending:   "bg-amber-100 text-amber-700 border-amber-200",
  completed: "bg-blue-100 text-blue-700 border-blue-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

const STATUS_ICONS: Record<RentalStatus, string> = {
  active: "●", pending: "◐", completed: "✓", cancelled: "✕",
};

function ReviewModal({ rental, onClose }: { rental: MyRental; onClose: () => void }) {
  const [stars, setStars] = useState(5);
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);

  const submit = () => {
    setTimeout(() => setDone(true), 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }}
      onClick={onClose}>
      <div onClick={e => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
        style={{ animation: "modalPop 0.3s cubic-bezier(0.16,1,0.3,1)" }}>
        {done ? (
          <div className="text-center py-6">
            <div className="text-5xl mb-3">⭐</div>
            <h3 className="font-extrabold text-gray-800 text-lg mb-1">Review Submitted!</h3>
            <p className="text-gray-500 text-sm mb-4">Thanks for helping other farmers choose trusted providers.</p>
            <button onClick={onClose} className="px-6 py-2.5 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all">Done</button>
          </div>
        ) : (
          <>
            <h3 className="font-extrabold text-gray-800 text-lg mb-1">Leave a Review</h3>
            <p className="text-gray-500 text-sm mb-4">{rental.emoji} {rental.implement} · {rental.provider}</p>

            <div className="flex gap-1 mb-4">
              {[1,2,3,4,5].map(i => (
                <button key={i} onClick={() => setStars(i)}
                  className={`text-3xl transition-transform hover:scale-110 ${i <= stars ? "text-amber-400" : "text-gray-200"}`}>
                  ★
                </button>
              ))}
            </div>

            <textarea value={text} onChange={e => setText(e.target.value)} rows={4}
              placeholder="Share your experience — condition of equipment, provider responsiveness, delivery punctuality..."
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 resize-none mb-4" />

            <div className="flex gap-3">
              <button onClick={onClose} className="flex-1 py-2.5 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:border-gray-400 transition-all">Cancel</button>
              <button onClick={submit}
                className="flex-1 py-2.5 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-md">
                Submit Review
              </button>
            </div>
          </>
        )}
      </div>
      <style>{`@keyframes modalPop { from{opacity:0;transform:scale(.95)} to{opacity:1;transform:scale(1)} }`}</style>
    </div>
  );
}

export default function MyRentalsPage() {
  const { plan } = usePlan();
  const [filter, setFilter] = useState<RentalStatus | "all">("all");
  const [reviewTarget, setReviewTarget] = useState<MyRental | null>(null);

  if (plan === "free") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full">
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Sign In Required</h2>
          <p className="text-gray-500 mb-6">Create a free account or log in to view your rental history and manage bookings.</p>
          <div className="space-y-3">
            <Link href="/signup" className="block w-full py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-md">Create Free Account</Link>
            <Link href="/login" className="block w-full py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:border-gray-400 transition-all">Log In</Link>
            <Link href="/marketplace/rentals" className="block text-sm text-green-600 font-semibold hover:underline pt-1">Browse Equipment →</Link>
          </div>
        </div>
      </div>
    );
  }

  const filtered = filter === "all" ? MOCK_RENTALS : MOCK_RENTALS.filter(r => r.status === filter);
  const stats = {
    active: MOCK_RENTALS.filter(r => r.status === "active").length,
    completed: MOCK_RENTALS.filter(r => r.status === "completed").length,
    spent: MOCK_RENTALS.reduce((s, r) => s + r.totalPaid, 0),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-800 to-emerald-700 py-10 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-green-300 mb-3">
            <Link href="/marketplace/rentals" className="hover:text-white transition-colors">Equipment Rental</Link>
            <span>/</span><span className="text-white">My Rentals</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white mb-6">My Rentals</h1>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Active Rentals", value: stats.active, emoji: "🔄" },
              { label: "Completed", value: stats.completed, emoji: "✅" },
              { label: "Total Spent", value: `₦${stats.spent.toLocaleString()}`, emoji: "💰" },
            ].map(s => (
              <div key={s.label} className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20">
                <div className="text-2xl mb-1">{s.emoji}</div>
                <div className="text-xl font-extrabold text-white">{s.value}</div>
                <div className="text-green-300 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap mb-6">
          {(["all", "active", "pending", "completed", "cancelled"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-semibold capitalize transition-all
                ${filter === f ? "bg-green-600 text-white shadow-sm" : "bg-white text-gray-600 border border-gray-200 hover:border-green-300 hover:text-green-700"}`}>
              {f === "all" ? "All Rentals" : f}
            </button>
          ))}
        </div>

        {/* Rental cards */}
        <div className="space-y-4">
          {filtered.map(rental => (
            <div key={rental.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-green-200 transition-all duration-200 p-5">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center text-3xl shadow-sm">
                    {rental.emoji}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{rental.implement}</h3>
                    <p className="text-sm text-gray-500">{rental.provider}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                      <span>📅 {rental.startDate} → {rental.endDate}</span>
                      <span>·</span>
                      <span>{rental.period}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border capitalize ${STATUS_STYLES[rental.status]}`}>
                    {STATUS_ICONS[rental.status]} {rental.status}
                  </span>
                  <div className="text-right">
                    <div className="font-extrabold text-gray-800">₦{rental.totalPaid.toLocaleString()}</div>
                    <div className="text-xs text-amber-600">+₦{rental.deposit.toLocaleString()} deposit</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <div className="text-xs text-gray-400 font-mono">{rental.id}</div>
                <div className="flex gap-2">
                  {rental.status === "completed" && !rental.reviewLeft && (
                    <button onClick={() => setReviewTarget(rental)}
                      className="px-4 py-1.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-xl text-xs font-bold
                                 hover:bg-amber-100 hover:border-amber-300 transition-all hover:-translate-y-0.5">
                      ⭐ Leave Review
                    </button>
                  )}
                  {rental.status === "completed" && rental.reviewLeft && (
                    <span className="px-3 py-1.5 bg-green-50 text-green-600 rounded-xl text-xs font-semibold">
                      ✓ Review left
                    </span>
                  )}
                  {rental.status === "active" && (
                    <button className="px-4 py-1.5 bg-red-50 text-red-600 border border-red-200 rounded-xl text-xs font-bold hover:bg-red-100 transition-all">
                      Request Extension
                    </button>
                  )}
                  <Link href="/marketplace/rentals"
                    className="px-4 py-1.5 bg-green-50 text-green-700 border border-green-200 rounded-xl text-xs font-bold hover:bg-green-100 transition-all">
                    Rent Again
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="font-bold text-gray-700 mb-2">No {filter} rentals</h3>
            <Link href="/marketplace/rentals" className="text-green-600 font-semibold hover:underline">Browse equipment to rent →</Link>
          </div>
        )}

        <div className="mt-8 text-center">
          <Link href="/marketplace/rentals"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
            🚜 Browse More Equipment
          </Link>
        </div>
      </div>

      {reviewTarget && <ReviewModal rental={reviewTarget} onClose={() => setReviewTarget(null)} />}
    </div>
  );
}
