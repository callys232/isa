import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Farm Assistant — ISA Platform",
  description: "Nigeria's most powerful AI farming assistant. Get crop recommendations, market prices, pest diagnosis, yield predictions, and weather forecasts — all in one place.",
  keywords: ["AI farm assistant Nigeria", "crop recommendation AI", "agricultural chatbot Nigeria", "farm intelligence"],
  alternates: { canonical: "https://isa-platform.ng/aiassistant" },
};

export default function AIAssistantLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
