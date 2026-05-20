"use client";

import Link from "next/link";
import { mockPurchases as PURCHASES } from "@/src/mocks/mockAccount";

const STATUS_STYLE: Record<string, string> = {
  delivered:   "bg-green-100 text-green-700",
  "in-transit":"bg-blue-100 text-blue-700",
  pending:     "bg-amber-100 text-amber-700",
  cancelled:   "bg-red-100 text-red-700",
};

const CAT_COLORS: Record<string, string> = {
  fertilizer:"bg-teal-50 text-teal-700", seeds:"bg-green-50 text-green-700",
  equipment:"bg-indigo-50 text-indigo-700", crops:"bg-amber-50 text-amber-700",
  livestock:"bg-orange-50 text-orange-700",
};

const totalSpent = PURCHASES.reduce((s, p) => s + p.amount, 0);

export default function PurchasesTab() {
  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:"Total Purchases", value: PURCHASES.length,             emoji:"🛒" },
          { label:"Total Spent",     value:`₦${totalSpent.toLocaleString()}`, emoji:"💰" },
          { label:"Delivered",       value: PURCHASES.filter(p=>p.status==="delivered").length, emoji:"✅" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center hover:shadow-md transition-all">
            <div className="text-2xl mb-1">{s.emoji}</div>
            <div className="font-extrabold text-gray-800 text-lg">{s.value}</div>
            <div className="text-xs text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-extrabold text-gray-800">Purchase History</h3>
          <Link href="/marketplace"
            className="text-xs text-green-600 font-semibold hover:underline">Buy more →</Link>
        </div>
        <div className="divide-y divide-gray-50">
          {PURCHASES.map(p => (
            <div key={p.id}
              className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors flex-wrap">
              <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-sm">
                {p.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-800 text-sm truncate">{p.title}</div>
                <div className="text-xs text-gray-500 mt-0.5">{p.seller} · {p.date}</div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 inline-block ${CAT_COLORS[p.category] ?? "bg-gray-100 text-gray-600"}`}>
                  {p.category}
                </span>
              </div>
              <div className="text-right shrink-0">
                <div className="font-extrabold text-gray-800">₦{p.amount.toLocaleString()}</div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_STYLE[p.status]}`}>
                  {p.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
