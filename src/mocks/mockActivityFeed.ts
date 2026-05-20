export interface FeedItem {
  id: number;
  icon: string;
  text: string;
  time: string;
  color: string;
  href: string;
}

export const mockActivityFeed: FeedItem[] = [
  { id: 1, icon: "📄", text: "Invoice #ISA-2026-0003 marked as Overdue",             time: "2h ago",  color: "bg-red-500",    href: "/invoice" },
  { id: 2, icon: "🌿", text: "AI Advisor: 3 crop recommendations generated",         time: "4h ago",  color: "bg-green-500",  href: "/ai-advisor" },
  { id: 3, icon: "🛒", text: "New marketplace listing: Tomatoes — Lagos",             time: "5h ago",  color: "bg-amber-500",  href: "/marketplace" },
  { id: 4, icon: "📡", text: "Sensor alert: Soil moisture low on Farm A",             time: "6h ago",  color: "bg-blue-500",   href: "/dashboard" },
  { id: 5, icon: "💰", text: "Invoice #ISA-2026-0001 paid — ₦195,750 received",       time: "1d ago",  color: "bg-green-500",  href: "/invoice" },
  { id: 6, icon: "🌦️", text: "Weather alert: Rain forecast for Kano weekend",        time: "1d ago",  color: "bg-sky-500",    href: "/ai-advisor" },
  { id: 7, icon: "📰", text: "New awareness article: Agro market trends Q2",          time: "2d ago",  color: "bg-purple-500", href: "/awareness" },
  { id: 8, icon: "🔬", text: "Pest alert: Fall Armyworm detected in SW states",       time: "2d ago",  color: "bg-red-500",    href: "/ai-advisor" },
  { id: 9, icon: "🚜", text: "New equipment rental: John Deere Tractor — Kano",       time: "3d ago",  color: "bg-indigo-500", href: "/marketplace/rentals" },
  { id: 10, icon: "🚛", text: "Truck rental confirmed: 5-tonne Lagos → Ibadan run",   time: "3d ago",  color: "bg-slate-500",  href: "/marketplace/rentals" },
];
