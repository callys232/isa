import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Farm Dashboard — ISA Platform",
  description: "Real-time IoT sensor data, weather intelligence, crop health alerts, and equipment rental status for your Nigerian farm. Powered by ISA Platform.",
  keywords: ["farm dashboard Nigeria", "IoT farm sensors", "crop monitoring", "farm management software"],
  alternates: { canonical: "https://isa-platform.ng/dashboard" },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
