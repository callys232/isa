import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agri Marketplace — ISA Platform Nigeria",
  description: "Nigeria's #1 agricultural marketplace. Buy and sell crops, livestock, seeds, fertilizer, and farm equipment. Secure escrow payments. Verified sellers. 36 states.",
  keywords: ["agricultural marketplace Nigeria", "buy farm produce Nigeria", "sell crops online", "agro marketplace", "farm equipment Nigeria"],
  alternates: { canonical: "https://isa-platform.ng/marketplace" },
  openGraph: {
    title: "ISA Agri Marketplace — Buy & Sell Farm Produce Nigeria",
    description: "Crops, livestock, seeds, fertilizer, equipment. Escrow-protected. Verified sellers. Nationwide delivery.",
    type: "website",
  },
};

export default function MarketplaceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
