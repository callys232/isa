"use client";

import Link from "next/link";
import { useProfile } from "@/src/context/UserContext";
import { mockActivityFeed as RECENT } from "@/src/mocks/mockAccount";

const STATS = [
  { emoji:"🚜", label:"Active Rentals",   value:"2",        color:"text-green-700",  bg:"bg-green-50",  border:"border-green-200" },
  { emoji:"🛒", label:"Purchases",        value:"7",        color:"text-blue-700",   bg:"bg-blue-50",   border:"border-blue-200" },
  { emoji:"📄", label:"Invoices",         value:"12",       color:"text-purple-700", bg:"bg-purple-50", border:"border-purple-200" },
  { emoji:"💰", label:"Total Spent",      value:"₦874,000", color:"text-amber-700",  bg:"bg-amber-50",  border:"border-amber-200" },
  { emoji:"🎬", label:"Videos Uploaded",  value:"4",        color:"text-rose-700",   bg:"bg-rose-50",   border:"border-rose-200" },
  { emoji:"📅", label:"Tasks This Month", value:"18",       color:"text-indigo-700", bg:"bg-indigo-50", border:"border-indigo-200" },
];

const TYPE_COLOR: Record<string, string> = {
  rental:"bg-green-500", purchase:"bg-blue-500", invoice:"bg-purple-500",
  video:"bg-rose-500", schedule:"bg-indigo-500", alert:"bg-amber-500",
};

export default function OverviewTab({ onTabChange }: { onTabChange: (t: string) => void }) {
  const { profile, plan } = useProfile();

  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {STATS.map(s => (
          <div key={s.label}
            className={`${s.bg} border ${s.border} rounded-2xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer`}>
            <div className="text-2xl mb-2">{s.emoji}</div>
            <div className={`text-2xl font-extrabold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { emoji:"🚜", label:"Rent Equipment",   href:"/marketplace/rentals" },
            { emoji:"🛒", label:"Browse Market",    href:"/marketplace" },
            { emoji:"📄", label:"Create Invoice",   href:"/invoice" },
            { emoji:"🤖", label:"Ask AI Advisor",   href:"/aiassistant" },
          ].map(a => (
            <Link key={a.label} href={a.href}
              className="flex flex-col items-center gap-2 bg-gray-50 hover:bg-green-50 border border-gray-100 hover:border-green-200
                         rounded-2xl p-4 text-center transition-all hover:-translate-y-0.5 hover:shadow-sm group">
              <span className="text-3xl group-hover:scale-110 transition-transform">{a.emoji}</span>
              <span className="text-xs font-semibold text-gray-700 group-hover:text-green-700">{a.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Farm snapshot */}
      {profile.farmName && (
        <div className="bg-gradient-to-br from-green-700 to-emerald-600 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-extrabold text-lg">🌾 {profile.farmName || "My Farm"}</h3>
            <button onClick={() => onTabChange("profile")}
              className="text-xs bg-white/20 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-white/30 transition-all border border-white/30">
              Edit Details
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label:"Farm Size",  value: profile.farmSize ? `${profile.farmSize} ha` : "—" },
              { label:"Location",   value: profile.state || "—" },
              { label:"Plan",       value: plan.charAt(0).toUpperCase() + plan.slice(1) },
            ].map(s => (
              <div key={s.label} className="bg-white/15 rounded-xl p-3 text-center">
                <div className="font-extrabold text-base">{s.value}</div>
                <div className="text-green-200 text-[11px] mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent activity */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-extrabold text-gray-800">Recent Activity</h3>
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{RECENT.length} events</span>
        </div>
        <div className="divide-y divide-gray-50">
          {RECENT.map((item, i) => (
            <Link key={i} href={item.href}
              className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50 hover:pl-6 transition-all duration-200 group">
              <div className={`w-2 h-2 rounded-full shrink-0 ${TYPE_COLOR[item.type]}`} />
              <span className="text-base shrink-0">{item.emoji}</span>
              <p className="text-xs text-gray-700 flex-1 group-hover:text-green-700 transition-colors">{item.text}</p>
              <span className="text-[10px] text-gray-400 shrink-0">{item.time}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
