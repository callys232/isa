import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Crop Advisor — ISA Platform",
  description: "AI-powered crop recommendations, pest detection, yield prediction, and price forecasting for Nigerian farmers. Covers all 36 states, 4 seasons, and 6 soil types.",
  keywords: ["AI crop advisor Nigeria", "pest detection AI", "yield predictor Nigeria", "crop price forecast"],
  alternates: { canonical: "https://isa-platform.ng/ai-advisor" },
};

export default function AIAdvisorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
