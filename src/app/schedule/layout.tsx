import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Farm Schedule & Task Manager — ISA Platform",
  description: "Plan and track all your farm activities — planting, irrigation, spraying, harvesting, and more. AI-powered reminders and seasonal scheduling for Nigerian farmers.",
  keywords: ["farm schedule Nigeria", "farm task management", "planting calendar", "irrigation schedule"],
  alternates: { canonical: "https://isa-platform.ng/schedule" },
};

export default function ScheduleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
