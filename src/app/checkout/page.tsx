import type { Metadata } from "next";
import { Suspense } from "react";
import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Upgrade to Premium — ISA Platform",
  description: "Complete your ISA Premium subscription. Secure checkout powered by Paystack. Instant access to all premium features.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading checkout…</p>
        </div>
      </div>
    }>
      <CheckoutClient />
    </Suspense>
  );
}
