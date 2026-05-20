"use client";

import { mockMonthlySpend as MONTHLY, mockCropPerformance as CROP_PERF } from "@/src/mocks/mockAccount";

const TOP_CATEGORIES = [
  { label:"Fertilizers", value:38, color:"bg-teal-500" },
  { label:"Equipment",   value:27, color:"bg-indigo-500" },
  { label:"Seeds",       value:18, color:"bg-green-500" },
  { label:"Crops",       value:11, color:"bg-amber-500" },
  { label:"Livestock",   value:6,  color:"bg-rose-500" },
];

const maxSpend = Math.max(...MONTHLY.map(m => m.spend));

export default function AnalyticsTab() {
  const totalSpend = MONTHLY.reduce((s, m) => s + m.spend, 0);
  const totalRentals = MONTHLY.reduce((s, m) => s + m.rentals, 0);
  const totalPurchases = MONTHLY.reduce((s, m) => s + m.purchases, 0);

  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label:"Total Spend (7mo)",  value:`₦${(totalSpend/1000).toFixed(0)}K`,  emoji:"💰", delta:"+23% vs last period", up:true },
          { label:"Total Rentals",      value: totalRentals,                          emoji:"🚜", delta:"+2 this month",       up:true },
          { label:"Total Purchases",    value: totalPurchases,                        emoji:"🛒", delta:"+5 this month",       up:true },
          { label:"Avg Monthly Spend",  value:`₦${Math.round(totalSpend/7/1000)}K`,  emoji:"📊", delta:"Steady growth",       up:true },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
            <div className="text-2xl mb-1">{s.emoji}</div>
            <div className="text-2xl font-extrabold text-gray-800">{s.value}</div>
            <div className="text-xs text-gray-500">{s.label}</div>
            <div className={`text-[11px] font-semibold mt-1 ${s.up ? "text-green-600" : "text-red-500"}`}>{s.delta}</div>
          </div>
        ))}
      </div>

      {/* Spend bar chart */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="font-extrabold text-gray-800 mb-5">Monthly Spend</h3>
        <div className="flex items-end gap-3 h-36">
          {MONTHLY.map(m => {
            const h = Math.round((m.spend / maxSpend) * 100);
            return (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-1.5 group">
                <div className="text-[10px] text-gray-500 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  ₦{(m.spend/1000).toFixed(0)}K
                </div>
                <div className="w-full bg-gray-100 rounded-t-lg overflow-hidden relative" style={{ height:`${Math.max(h, 4)}%`, minHeight:"8px" }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-green-600 to-emerald-400 rounded-t-lg
                                  group-hover:from-green-700 group-hover:to-emerald-500 transition-colors" />
                </div>
                <div className="text-[10px] text-gray-400 font-medium">{m.month}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two-col: categories + crop performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Spend by category */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-extrabold text-gray-800 mb-4">Spend by Category</h3>
          <div className="space-y-3">
            {TOP_CATEGORIES.map(c => (
              <div key={c.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">{c.label}</span>
                  <span className="font-bold text-gray-800">{c.value}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full ${c.color} rounded-full transition-all duration-700`}
                    style={{ width:`${c.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Crop performance */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-extrabold text-gray-800 mb-4">Crop Performance</h3>
          <div className="space-y-3">
            {CROP_PERF.map(c => (
              <div key={c.crop}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-green-50 hover:border-green-200 border border-transparent transition-all">
                <span className="text-2xl">{c.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-gray-800 text-sm">{c.crop}</div>
                  <div className="text-xs text-gray-400">{c.planted} planted · {c.expected} expected</div>
                  <div className="h-1.5 bg-gray-200 rounded-full mt-1.5">
                    <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"
                      style={{ width:`${c.health}%` }} />
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-bold text-green-700 text-sm">{c.revenue}</div>
                  <div className="text-[10px] text-gray-400">{c.health}% health</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI insight */}
      <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-5 text-white">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">🤖</span>
          <h4 className="font-extrabold">AI Spend Insight</h4>
        </div>
        <p className="text-blue-200 text-sm leading-relaxed">
          Your fertilizer spending increased <strong className="text-white">38%</strong> this quarter, which correlates with
          a <strong className="text-white">23% improvement</strong> in your maize health score. Consider diversifying into
          organic compost (currently 0% of spend) to reduce long-term input costs by ~15%.
        </p>
      </div>
    </div>
  );
}
