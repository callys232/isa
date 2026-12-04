"use client";
import InvoiceGenerator from "@/src/components/Invoice";
import { usePlan } from "@/src/context/UserContext";
import GuestGate from "@/src/components/ui/GuestGate";
import Link from "next/link";

function FreeBanner({ used, limit }: { used: number; limit: number }) {
  const remaining = limit - used;
  return (
    <div className={`flex items-center justify-between px-5 py-3 text-sm font-medium
      ${remaining <= 1 ? "bg-red-50 border-b border-red-100 text-red-700" : "bg-amber-50 border-b border-amber-100 text-amber-700"}`}>
      <span>
        {remaining > 0
          ? `Free plan: ${remaining} of ${limit} invoices remaining this month`
          : "You've reached your free invoice limit for this month"}
      </span>
      <Link href="/premium" className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700 transition-all">
        Upgrade for Unlimited →
      </Link>
    </div>
  );
}

export default function InvoicePage() {
  const { isPremium } = usePlan();
  const freeUsed = 2;

  return (
    <GuestGate
      feature="Farm Invoice Manager"
      tagline="Create professional invoices for your produce sales in seconds — PDF export, payment tracking, and client management built for agribusiness."
      emoji="📄"
      benefits={[
        "Professional invoice templates for farm produce and equipment",
        "PDF export with your farm branding and signature",
        "Track payment status — paid, pending, overdue",
        "Client management with purchase history",
        "5 free invoices per month on the free plan",
      ]}
    >
      <div>
        {!isPremium && <FreeBanner used={freeUsed} limit={5} />}
        <InvoiceGenerator />
      </div>
    </GuestGate>
  );
}
