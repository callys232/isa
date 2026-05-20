import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Farm Invoice Builder — ISA Platform",
  description: "Create professional farm invoices in seconds. PDF export, itemized billing, payment tracking, and client management — built for Nigerian agro-businesses.",
  keywords: ["farm invoice Nigeria", "agro invoice builder", "farm billing software", "agricultural invoice PDF"],
  alternates: { canonical: "https://isa-platform.ng/invoice" },
};

export default function InvoiceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
