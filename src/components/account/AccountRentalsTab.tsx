"use client";

import { useState } from "react";
import Link from "next/link";
import { mockAccountRentals as RENTALS, AccountRental } from "@/src/mocks/mockAccount";

type RentalStatus = AccountRental["status"];

const STATUS_STYLE: Record<RentalStatus, string> = {
  active:    "bg-green-100 text-green-700",
  pending:   "bg-amber-100 text-amber-700",
  completed: "bg-blue-100 text-blue-700",
  cancelled: "bg-red-100 text-red-700",
};

function ReviewModal({ name, onClose }: { name: string; onClose: () => void }) {
  const [stars, setStars] = useState(5);
  const [text, setText]   = useState("");
  const [done, setDone]   = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background:"rgba(0,0,0,0.6)", backdropFilter:"blur(6px)" }}
      onClick={onClose}>
      <div onClick={e => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
        style={{ animation:"modalPop 0.3s cubic-bezier(0.16,1,0.3,1)" }}>
        {done ? (
          <div className="text-center py-4">
            <div className="text-5xl mb-3">⭐</div>
            <h3 className="font-extrabold text-gray-800 text-lg mb-1">Review Submitted!</h3>
            <p className="text-gray-500 text-sm mb-4">Thanks for helping other farmers choose trusted providers.</p>
            <button onClick={onClose} className="px-6 py-2.5 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all">Done</button>
          </div>
        ) : (
          <>
            <h3 className="font-extrabold text-gray-800 text-lg mb-1">Leave a Review</h3>
            <p className="text-gray-500 text-sm mb-4">{name}</p>
            <div className="flex gap-1 mb-4">
              {[1,2,3,4,5].map(i => (
                <button key={i} onClick={() => setStars(i)}
                  className={`text-3xl transition-transform hover:scale-110 ${i <= stars ? "text-amber-400" : "text-gray-200"}`}>★</button>
              ))}
            </div>
            <textarea value={text} onChange={e => setText(e.target.value)} rows={4}
              placeholder="Share your experience — condition of equipment, provider responsiveness…"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 resize-none mb-4" />
            <div className="flex gap-3">
              <button onClick={onClose} className="flex-1 py-2.5 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:border-gray-400 transition-all">Cancel</button>
              <button onClick={() => setDone(true)} className="flex-1 py-2.5 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all shadow-md">Submit</button>
            </div>
          </>
        )}
      </div>
      <style>{`@keyframes modalPop{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}

export default function AccountRentalsTab() {
  const [filter, setFilter] = useState<RentalStatus | "all">("all");
  const [reviewing, setReviewing] = useState<{ id: string; name: string } | null>(null);

  const filtered = filter === "all" ? RENTALS : RENTALS.filter(r => r.status === filter);
  const stats = {
    active:    RENTALS.filter(r => r.status === "active").length,
    completed: RENTALS.filter(r => r.status === "completed").length,
    spent:     RENTALS.reduce((s, r) => s + r.paid, 0),
  };

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { emoji:"🔄", label:"Active",    value: stats.active },
          { emoji:"✅", label:"Completed", value: stats.completed },
          { emoji:"💰", label:"Total Paid",value:`₦${stats.spent.toLocaleString()}` },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center hover:shadow-md transition-all">
            <div className="text-2xl mb-1">{s.emoji}</div>
            <div className="font-extrabold text-gray-800 text-lg">{s.value}</div>
            <div className="text-xs text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-wrap gap-3">
          <h3 className="font-extrabold text-gray-800">My Rentals</h3>
          <div className="flex items-center gap-2 flex-wrap">
            {(["all","active","pending","completed"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition-all
                  ${filter === f ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                {f === "all" ? "All" : f}
              </button>
            ))}
            <Link href="/marketplace/rentals"
              className="px-3 py-1.5 bg-green-600 text-white rounded-full text-xs font-bold hover:bg-green-700 transition-all shadow-sm">
              + New Rental
            </Link>
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {filtered.map(r => (
            <div key={r.id} className="flex items-start gap-4 px-5 py-4 hover:bg-gray-50 transition-colors flex-wrap">
              <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center text-2xl shadow-sm shrink-0">
                {r.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-800 text-sm">{r.name}</div>
                <div className="text-xs text-gray-500 mt-0.5">{r.provider}</div>
                <div className="text-xs text-gray-400 mt-0.5">📅 {r.start} → {r.end} · {r.days}</div>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLE[r.status]}`}>
                  ● {r.status}
                </span>
                <div className="font-extrabold text-gray-800 text-sm">₦{r.paid.toLocaleString()}</div>
                <div className="text-[10px] text-amber-600">+₦{r.deposit.toLocaleString()} deposit</div>
              </div>
              <div className="w-full flex justify-end gap-2 mt-1">
                {r.status === "completed" && !r.reviewLeft && (
                  <button onClick={() => setReviewing({ id: r.id, name: r.name })}
                    className="px-3 py-1.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-xl text-xs font-bold hover:bg-amber-100 transition-all hover:-translate-y-0.5">
                    ⭐ Leave Review
                  </button>
                )}
                {r.status === "completed" && r.reviewLeft && (
                  <span className="px-3 py-1.5 bg-green-50 text-green-600 rounded-xl text-xs font-semibold">✓ Reviewed</span>
                )}
                <Link href="/marketplace/rentals"
                  className="px-3 py-1.5 bg-green-50 text-green-700 border border-green-200 rounded-xl text-xs font-bold hover:bg-green-100 transition-all">
                  Rent Again
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {reviewing && (
        <ReviewModal name={reviewing.name} onClose={() => setReviewing(null)} />
      )}
    </div>
  );
}
