"use client";

import Link from "next/link";
import { mockAccountTasks as TASKS } from "@/src/mocks/mockAccount";

const PRI_COLOR: Record<string, string> = {
  Critical: "bg-red-100 text-red-700", High: "bg-amber-100 text-amber-700",
  Medium: "bg-blue-100 text-blue-700", Low: "bg-gray-100 text-gray-600",
};
const STATUS_ICON: Record<string, string> = {
  "Pending": "○", "In Progress": "◑", "Done": "✓",
};

export default function ScheduleTab() {
  const done    = TASKS.filter(t => t.status === "Done").length;
  const active  = TASKS.filter(t => t.status !== "Done").length;
  const overdue = 0;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:"Active Tasks",    value: active,  emoji:"📋", color:"text-green-700" },
          { label:"Completed Today", value: done,    emoji:"✅", color:"text-blue-700" },
          { label:"Overdue",         value: overdue, emoji:"⚠️", color:"text-red-700" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center hover:shadow-md transition-all">
            <div className="text-2xl mb-1">{s.emoji}</div>
            <div className={`font-extrabold text-lg ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-extrabold text-gray-800">Upcoming Tasks</h3>
          <Link href="/schedule"
            className="text-xs text-green-600 font-semibold hover:underline">Open Full Schedule →</Link>
        </div>
        <div className="divide-y divide-gray-50">
          {TASKS.filter(t => t.status !== "Done").map(t => (
            <div key={t.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0
                ${t.status === "In Progress" ? "border-green-500 bg-green-50 text-green-600" : "border-gray-300 text-gray-300"}`}>
                {STATUS_ICON[t.status]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-800 text-sm truncate">{t.title}</div>
                <div className="text-xs text-gray-400 mt-0.5">{t.farm} · {t.date}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${PRI_COLOR[t.priority]}`}>{t.priority}</span>
                <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{t.category}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="px-5 py-4 border-t border-gray-100">
          <Link href="/schedule"
            className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-bold text-sm hover:shadow-md hover:-translate-y-0.5 transition-all shadow-sm">
            📅 Open Farm Schedule
          </Link>
        </div>
      </div>
    </div>
  );
}
