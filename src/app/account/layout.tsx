import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "My Account — ISA Platform",
  description: "Manage your ISA account: rentals, purchases, invoices, farm profile, documents, analytics, and plan.",
  robots: { index: false, follow: false },
};
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
