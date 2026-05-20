import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Farm Equipment Rental & Marketplace — Tractors, Drones, Trucks",
  description:
    "Rent or buy tractors, combine harvesters, drones, sprayers, cold storage, and farm trucks in Nigeria. Verified providers. Daily, weekly & monthly rates. Nationwide delivery. ISA Platform — Nigeria's #1 Agri Equipment Marketplace.",
  keywords: [
    "farm equipment rental Nigeria",
    "tractor rental Nigeria",
    "agricultural drone rental",
    "combine harvester rental",
    "sprayer rental Nigeria",
    "farm truck rental",
    "cold storage rental",
    "drip irrigation kit Nigeria",
    "farm implement hire",
    "agro equipment marketplace",
    "rent farm machinery Nigeria",
    "power tiller rental",
    "agricultural logistics Nigeria",
    "ISA platform farm rental",
    "farm produce truck Nigeria",
  ],
  openGraph: {
    title: "Farm Equipment Rental — ISA Platform Nigeria",
    description:
      "Rent tractors, drones, sprayers, cold storage & trucks. Or buy outright. Verified providers across all 36 Nigerian states.",
    type: "website",
  },
  alternates: { canonical: "https://isa-platform.ng/marketplace/rentals" },
};

export default function RentalsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
