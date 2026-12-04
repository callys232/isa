import type { Metadata } from "next";
import PricingPlans from "@/src/components/premium/PricingPlans";

export const metadata: Metadata = {
  title: "Pricing & Plans — ISA Platform",
  description:
    "Choose your ISA plan. Free tier available. Premium from ₦20,000/month — unlock AI crop advisory, unlimited invoices, marketplace posting, yield predictor, price forecaster, and equipment rental priority access.",
  keywords: [
    "ISA platform pricing", "agro SaaS Nigeria pricing", "farm management subscription",
    "agricultural AI premium", "ISA premium plan Nigeria",
  ],
  alternates: { canonical: "https://isa-platform.ng/premium" },
};

export default function PremiumPage() {
  return <PricingPlans />;
}
