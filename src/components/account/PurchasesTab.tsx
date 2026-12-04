"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { mockPurchases as PURCHASES } from "@/src/mocks/mockAccount";
import type { UnifiedOrder, EscrowStatus } from "@/src/lib/orderStore";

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
  const [liveOrders, setLiveOrders] = useState<UnifiedOrder[]>([]);

  const loadOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      if (data?.ok && Array.isArray(data.orders)) setLiveOrders(data.orders);
    } catch { /* noop */ }
  };

  useEffect(() => {
    void loadOrders();
  }, []);

  const advanceEscrow = async (orderId: string, escrowStatus: EscrowStatus) => {
    const res = await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, escrowStatus }),
    });
    const data = await res.json();
    if (data?.ok && data.order) {
      setLiveOrders(prev => prev.map(o => (o.orderId === orderId ? data.order : o)));
    }
  };

  return (
    <div className="space-y-5">
      {/* Live Escrow & Cargo Tracker */}
      {liveOrders.length > 0 && (
        <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-indigo-50 bg-indigo-50/40">
            <div>
              <h3 className="font-extrabold text-gray-900 text-sm">🔒 Live Escrow &amp; Cargo Tracker</h3>
              <p className="text-[11px] text-gray-500">Funds stay protected in escrow until delivery is confirmed.</p>
            </div>
            <Link href="/marketplace" className="text-xs font-bold text-indigo-600 hover:underline">
              New Order →
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {liveOrders.map(o => (
              <div key={o.orderId} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-[11px] font-mono font-bold text-gray-500">{o.orderId}</span>
                    {o.waybillId && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                        🚚 Waybill: {o.waybillId}
                      </span>
                    )}
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      o.escrowStatus === "Released to Seller"
                        ? "bg-emerald-100 text-emerald-700"
                        : o.escrowStatus === "Disputed"
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-800"
                    }`}>
                      {o.escrowStatus}
                    </span>
                  </div>
                  <p className="text-sm font-extrabold text-gray-900">
                    {o.title} ({o.qty} {o.unit})
                  </p>
                  <p className="text-xs text-gray-500">
                    ₦{o.totalNaira.toLocaleString()} · {o.gateway.toUpperCase()} · {o.state}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap shrink-0">
                  {o.escrowStatus === "Held in Escrow" && (
                    <button
                      type="button"
                      onClick={() => void advanceEscrow(o.orderId, "Cargo Dispatched")}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700"
                    >
                      Dispatch Cargo
                    </button>
                  )}
                  {o.escrowStatus === "Cargo Dispatched" && (
                    <button
                      type="button"
                      onClick={() => void advanceEscrow(o.orderId, "Released to Seller")}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                    >
                      ✓ Confirm Delivery &amp; Release
                    </button>
                  )}
                  {o.escrowStatus !== "Released to Seller" && o.escrowStatus !== "Disputed" && (
                    <button
                      type="button"
                      onClick={() => void advanceEscrow(o.orderId, "Disputed")}
                      className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50"
                    >
                      Dispute
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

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
