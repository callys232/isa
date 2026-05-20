"use client";

import { useState } from "react";
import Link from "next/link";

const PROVIDER_APPLICATIONS = [
  { id: "PA-001", name: "AgroMech Services Ltd", state: "Kano", equipment: "John Deere Tractor 75HP", submitted: "2026-05-18", status: "pending" },
  { id: "PA-002", name: "SunFarm Logistics",     state: "Lagos", equipment: "10-Tonne Refrigerated Truck", submitted: "2026-05-17", status: "pending" },
  { id: "PA-003", name: "Delta AgroTech",         state: "Delta", equipment: "Cold Room 2-Tonne",    submitted: "2026-05-15", status: "approved" },
  { id: "PA-004", name: "NorthDrone Nigeria",     state: "Kaduna", equipment: "Agricultural Drone 10L", submitted: "2026-05-14", status: "approved" },
  { id: "PA-005", name: "IriWater Systems",       state: "Oyo",  equipment: "Drip Irrigation Kit",  submitted: "2026-05-13", status: "rejected" },
];

const RECENT_BOOKINGS = [
  { id: "RNT-2026-041", renter: "Chukwuemeka A.", implement: "🚜 Tractor 75HP", provider: "AgroMech Services", amount: 255000, commission: 20400, status: "active",    date: "2026-05-20" },
  { id: "RNT-2026-040", renter: "Fatima Bello",   implement: "🛸 Drone 10L",    provider: "NorthDrone Nigeria", amount: 45000,  commission: 5400,  status: "completed", date: "2026-05-19" },
  { id: "RNT-2026-039", renter: "Ibrahim Musa",   implement: "🚛 Truck 5T",     provider: "SunFarm Logistics",  amount: 55000,  commission: 4400,  status: "completed", date: "2026-05-18" },
  { id: "RNT-2026-038", renter: "Ngozi Eze",      implement: "❄️ Cold Room",    provider: "Delta AgroTech",     amount: 100000, commission: 11000, status: "pending",   date: "2026-05-17" },
  { id: "RNT-2026-037", renter: "Tunde Adeyemi",  implement: "💧 Drip Kit",     provider: "IriWater Systems",   amount: 60000,  commission: 6000,  status: "completed", date: "2026-05-16" },
];

const KPI_STATS = [
  { label: "Total Rentals",      value: "1,284",    icon: "🔄", delta: "+18% this month",  color: "text-green-600" },
  { label: "Active Bookings",    value: "47",        icon: "📅", delta: "+5 today",          color: "text-blue-600" },
  { label: "Commission Earned",  value: "₦4.2M",    icon: "💰", delta: "+₦380K this month", color: "text-green-700" },
  { label: "Pending Approvals",  value: "2",         icon: "⏳", delta: "Needs review",      color: "text-amber-600" },
];

const STATUS_STYLE: Record<string, string> = {
  pending:   "bg-amber-100 text-amber-700",
  approved:  "bg-green-100 text-green-700",
  rejected:  "bg-red-100 text-red-700",
  active:    "bg-blue-100 text-blue-700",
  completed: "bg-gray-100 text-gray-600",
};

export default function RentalsTab() {
  const [appStatus, setAppStatus] = useState<Record<string, string>>({});

  const approve = (id: string) => setAppStatus(s => ({ ...s, [id]: "approved" }));
  const reject  = (id: string) => setAppStatus(s => ({ ...s, [id]: "rejected" }));

  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_STATS.map(k => (
          <div key={k.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-green-200 transition-all">
            <div className="text-2xl mb-2">{k.icon}</div>
            <div className={`text-2xl font-extrabold ${k.color}`}>{k.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{k.label}</div>
            <div className="text-[11px] text-green-600 font-semibold mt-1">{k.delta}</div>
          </div>
        ))}
      </div>

      {/* Provider applications */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-extrabold text-gray-800">Provider Applications</h3>
          <span className="text-xs bg-amber-100 text-amber-700 font-bold px-2.5 py-1 rounded-full">
            {PROVIDER_APPLICATIONS.filter(p => (appStatus[p.id] ?? p.status) === "pending").length} pending
          </span>
        </div>
        <div className="divide-y divide-gray-50">
          {PROVIDER_APPLICATIONS.map(app => {
            const status = appStatus[app.id] ?? app.status;
            return (
              <div key={app.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors flex-wrap">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-800 text-sm">{app.name}</div>
                  <div className="text-xs text-gray-500">{app.equipment} · {app.state} State · {app.submitted}</div>
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLE[status]}`}>{status}</span>
                {status === "pending" && (
                  <div className="flex gap-2">
                    <button onClick={() => approve(app.id)}
                      className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700 transition-all hover:scale-105 active:scale-95">
                      ✓ Approve
                    </button>
                    <button onClick={() => reject(app.id)}
                      className="px-3 py-1.5 bg-red-100 text-red-600 rounded-lg text-xs font-bold hover:bg-red-200 transition-all active:scale-95">
                      ✕ Reject
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent bookings */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-extrabold text-gray-800">Recent Rental Bookings</h3>
          <Link href="/marketplace/rentals" className="text-xs text-blue-600 font-semibold hover:underline">
            View marketplace →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["Booking ID", "Renter", "Equipment", "Provider", "Amount", "Commission", "Status", "Date"].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {RECENT_BOOKINGS.map(b => (
                <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{b.id}</td>
                  <td className="px-4 py-3 font-semibold text-gray-800 whitespace-nowrap">{b.renter}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{b.implement}</td>
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap text-xs">{b.provider}</td>
                  <td className="px-4 py-3 font-bold text-gray-800">₦{b.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 font-semibold text-green-600">₦{b.commission.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full capitalize ${STATUS_STYLE[b.status]}`}>{b.status}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400">{b.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Commission breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Equipment Rentals",    value: "₦2.8M",  pct: "67%",  color: "bg-green-500" },
          { label: "Equipment Purchases",  value: "₦1.1M",  pct: "26%",  color: "bg-blue-500" },
          { label: "Logistics & Trucks",   value: "₦308K",  pct: "7%",   color: "bg-violet-500" },
        ].map(c => (
          <div key={c.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-700">{c.label}</span>
              <span className="text-xs text-gray-400">{c.pct}</span>
            </div>
            <div className="text-xl font-extrabold text-gray-800 mb-2">{c.value}</div>
            <div className="h-2 bg-gray-100 rounded-full">
              <div className={`h-full ${c.color} rounded-full transition-all duration-500`} style={{ width: c.pct }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
