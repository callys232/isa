import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ISA FarmTV — Agricultural Videos, News & Farming Guides",
  description:
    "Watch farming videos, market intelligence reports, pest control guides, success stories, farm comedy, and live Q&A sessions from ISA FarmTV — Africa's agricultural content channel.",
  keywords: [
    "farming videos Nigeria", "agricultural education Africa", "farm comedy videos",
    "crop guide Nigeria", "pest control farming", "farm market prices video",
    "ISA FarmTV YouTube", "farming success stories", "agro news Nigeria",
    "tractor farming Africa", "maize farming guide", "tomato farming profit",
  ],
  alternates: { canonical: "https://isa-platform.ng/awareness" },
  openGraph: {
    title: "ISA FarmTV — Agricultural Videos & Farming Guides",
    description: "Watch farming guides, market intelligence, comedy, and live Q&A from ISA FarmTV.",
    type: "website",
  },
};

export default function AwarenessLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
