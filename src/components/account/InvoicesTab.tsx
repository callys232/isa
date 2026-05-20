"use client";

import Link from "next/link";
import { mockInvoices as INVOICES } from "@/src/mocks/mockAccount";

const STATUS_STYLE: Record<string, string> = {
  paid:    "bg-green-100 text-green-700",
  pending: "bg-amber-100 text-amber-700",
  overdue: "bg-red-100 text-red-700",
  draft:   "bg-gray-100 text-gray-600",
};

export default function InvoicesTab() {
  const paid    = INVOICES.filter(i => i.status === "paid").reduce((s, i) => s + i.amount, 0);
  const pending = INVOICES.filter(i => i.status === "pending").reduce((s, i) => s + i.amount, 0);
  const overdue = INVOICES.filter(i => i.status === "overdue").reduce((s, i) => s + i.amount, 0);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:"Paid",    value:`₦${paid.toLocaleString()}`,    emoji:"✅", color:"text-green-700", bg:"bg-green-50",  border:"border-green-200" },
          { label:"Pending", value:`₦${pending.toLocaleString()}`, emoji:"⏳", color:"text-amber-700", bg:"bg-amber-50",  border:"border-amber-200" },
          { label:"Overdue", value:`₦${overdue.toLocaleString()}`, emoji:"🔴", color:"text-red-700",   bg:"bg-red-50",    border:"border-red-200" },
        ].map(s => (
          <div key={s.label} className={`${s.bg} border ${s.border} rounded-2xl p-4 text-center hover:shadow-md transition-all`}>
            <div className="text-2xl mb-1">{s.emoji}</div>
            <div className={`font-extrabold text-lg ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-extrabold text-gray-800">All Invoices</h3>
          <Link href="/invoice"
            className="px-4 py-2 bg-green-600 text-white rounded-xl text-xs font-bold hover:bg-green-700 transition-all shadow-sm hover:-translate-y-0.5">
            + Create Invoice
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["Invoice", "Client", "Amount", "Issued", "Due", "Status", ""].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {INVOICES.map(inv => (
                <tr key={inv.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-4 py-3 font-mono text-xs text-green-700 font-bold">#{inv.id}</td>
                  <td className="px-4 py-3 font-semibold text-gray-800 whitespace-nowrap">{inv.client}</td>
                  <td className="px-4 py-3 font-extrabold text-gray-800">₦{inv.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{inv.issued}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{inv.due}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLE[inv.status]}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link href="/invoice"
                      className="text-xs text-blue-600 font-semibold hover:underline opacity-0 group-hover:opacity-100 transition-opacity">
                      View →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
