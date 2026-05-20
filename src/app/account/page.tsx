"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { useAuth } from "@/src/context/UserContext";

import OverviewTab     from "@/src/components/account/OverviewTab";
import PurchasesTab    from "@/src/components/account/PurchasesTab";
import VideosTab       from "@/src/components/account/VideosTab";
import InvoicesTab     from "@/src/components/account/InvoicesTab";
import ScheduleTab     from "@/src/components/account/ScheduleTab";
import LegalDocsTab    from "@/src/components/account/LegalDocsTab";
import AnalyticsTab    from "@/src/components/account/AnalyticsTab";
import PlanTab         from "@/src/components/account/PlanTab";
import EditProfileForm from "@/src/components/account/EditProfileForm";

// My Rentals tab is the existing standalone page — link to it
import AccountRentalsTab from "@/src/components/account/AccountRentalsTab";

type Tab =
  | "overview" | "rentals" | "purchases" | "videos" | "invoices"
  | "schedule" | "profile" | "legal" | "analytics" | "plan";

const NAV: { id: Tab; emoji: string; label: string; badge?: string }[] = [
  { id:"overview",   emoji:"📊", label:"Overview" },
  { id:"analytics",  emoji:"📈", label:"Analytics" },
  { id:"rentals",    emoji:"🚜", label:"My Rentals" },
  { id:"purchases",  emoji:"🛒", label:"Purchases" },
  { id:"videos",     emoji:"🎬", label:"Videos & Drafts" },
  { id:"invoices",   emoji:"📄", label:"Invoices" },
  { id:"schedule",   emoji:"📅", label:"Schedule" },
  { id:"legal",      emoji:"📋", label:"Legal Docs" },
  { id:"profile",    emoji:"👤", label:"Profile & Settings" },
  { id:"plan",       emoji:"⭐", label:"My Plan" },
];

const PLAN_COLOR: Record<string, string> = {
  free:     "bg-gray-100 text-gray-600",
  premium:  "bg-green-100 text-green-700",
  admin:    "bg-purple-100 text-purple-700",
};

function AccountPageInner() {
  const router = useRouter();
  const params = useSearchParams();
  const { loggedIn, profile, plan, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>((params.get("tab") as Tab) || "overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Redirect to login if not logged in
  useEffect(() => {
    if (!loggedIn) router.push("/login");
  }, [loggedIn, router]);

  if (!loggedIn) return null;

  const displayName = profile.name || profile.email?.split("@")[0] || "Farmer";
  const initials    = displayName.slice(0, 2).toUpperCase();

  const renderTab = () => {
    switch (activeTab) {
      case "overview":  return <OverviewTab onTabChange={(t) => setActiveTab(t as Tab)} />;
      case "analytics": return <AnalyticsTab />;
      case "rentals":   return <AccountRentalsTab />;
      case "purchases": return <PurchasesTab />;
      case "videos":    return <VideosTab />;
      case "invoices":  return <InvoicesTab />;
      case "schedule":  return <ScheduleTab />;
      case "legal":     return <LegalDocsTab />;
      case "profile":   return (
        <div>
          <h2 className="text-xl font-extrabold text-gray-800 mb-6">Profile &amp; Settings</h2>
          <EditProfileForm onClose={() => setActiveTab("overview")} />
        </div>
      );
      case "plan":      return <PlanTab />;
    }
  };

  const currentLabel = NAV.find(n => n.id === activeTab)?.label ?? "";

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* ── Sidebar ── */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 flex flex-col bg-white border-r border-gray-100 shadow-lg
        transition-all duration-300 lg:static lg:shadow-none lg:translate-x-0
        ${sidebarOpen ? "translate-x-0 w-72" : "-translate-x-full w-72"} lg:w-64 shrink-0
      `}>
        {/* Profile block */}
        <div className="p-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-gradient-to-br from-green-600 to-emerald-500 flex items-center justify-center shadow-md shrink-0">
              {profile.avatar
                ? <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
                : <span className="text-white font-extrabold text-xl">{initials}</span>
              }
            </div>
            <div className="min-w-0">
              <p className="font-extrabold text-gray-800 truncate">{displayName}</p>
              {profile.email && <p className="text-xs text-gray-400 truncate">{profile.email}</p>}
              <span className={`mt-1 inline-block text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${PLAN_COLOR[plan]}`}>
                {plan} plan
              </span>
            </div>
          </div>

          {profile.farmName && (
            <div className="mt-3 bg-green-50 rounded-xl px-3 py-2 border border-green-100">
              <p className="text-xs font-semibold text-green-700 truncate">🌾 {profile.farmName}</p>
              {profile.farmSize && <p className="text-[10px] text-green-500 mt-0.5">{profile.farmSize} hectares · {profile.state}</p>}
            </div>
          )}

          {!profile.farmName && (
            <button onClick={() => setActiveTab("profile")}
              className="mt-3 w-full py-2 bg-green-50 border border-dashed border-green-300 rounded-xl text-xs font-bold text-green-700 hover:bg-green-100 transition-all">
              + Complete Your Profile
            </button>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          {NAV.map(item => (
            <button key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold mb-0.5
                transition-all duration-150 hover:scale-[1.01] active:scale-95 group
                ${activeTab === item.id
                  ? "bg-green-600 text-white shadow-md shadow-green-600/30"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"}`}>
              <span className={`text-base transition-transform duration-150 ${activeTab !== item.id ? "group-hover:scale-110" : ""}`}>
                {item.emoji}
              </span>
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full
                  ${activeTab === item.id ? "bg-white/25 text-white" : "bg-red-500 text-white"}`}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Footer links */}
        <div className="p-3 border-t border-gray-100 space-y-1">
          <Link href="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-all">
            <span>📡</span> Farm Dashboard
          </Link>
          <Link href="/marketplace" className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-all">
            <span>🛒</span> Marketplace
          </Link>
          <button onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-500 hover:bg-red-50 transition-all">
            <span>🚪</span> Log Out
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-100 px-6 py-3.5 flex items-center gap-4 sticky top-0 z-20">
          {/* Mobile hamburger */}
          <button onClick={() => setSidebarOpen(o => !o)}
            className="lg:hidden w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-all">
            ☰
          </button>
          <h1 className="font-extrabold text-gray-800">{currentLabel}</h1>
          <div className="ml-auto flex items-center gap-3">
            {activeTab === "profile" && (
              <span className="text-xs text-gray-400">4-step form</span>
            )}
            <Link href="/"
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
              ← Back to Home
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl mx-auto">
            {renderTab()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading your account…</p>
        </div>
      </div>
    }>
      <AccountPageInner />
    </Suspense>
  );
}
