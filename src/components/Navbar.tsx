"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { useAuth, useLocale, Locale } from "@/src/context/UserContext";
import { STANDPOINT_LIST } from "@/src/config/standpoints";
import { LOCALE_OPTIONS } from "@/src/config/i18n";

const NAV_LINKS = [
  { name: "Home",        href: "/" },
  { name: "Awareness",   href: "/awareness" },
  { name: "Marketplace", href: "/marketplace" },
  { name: "Rentals",     href: "/marketplace/rentals" },
  { name: "Dashboard",   href: "/dashboard" },
  { name: "AI Hub",      href: "/aiassistant" },
  { name: "Schedule",    href: "/schedule" },
  { name: "Invoice",     href: "/invoice" },
  { name: "Pricing",     href: "/premium" },
];

const PLAN_BADGE: Record<string, { label: string; cls: string }> = {
  free:    { label: "Free",    cls: "bg-gray-100 text-gray-600" },
  premium: { label: "Premium", cls: "bg-green-100 text-green-700" },
  admin:   { label: "Admin",   cls: "bg-purple-100 text-purple-700" },
};

export default function Navbar() {
  const pathname = usePathname();
  const router   = useRouter();
  const { loggedIn, profile, plan, standpoint, role, setRole, logout } = useAuth();
  const { locale, setLocale } = useLocale();
  const [isOpen,    setIsOpen]    = useState(false);
  const [userOpen,  setUserOpen]  = useState(false);

  const badge   = PLAN_BADGE[plan] ?? PLAN_BADGE.free;
  const initials = (profile.name || profile.email || "U").slice(0, 2).toUpperCase();

  const handleLogout = () => {
    logout();
    setUserOpen(false);
    router.push("/");
  };

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image src="/isa.png" alt="ISA Logo" width={40} height={40}
              className="transition-transform duration-300 hover:scale-110" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0.5 overflow-x-auto">
            {NAV_LINKS.map(link => {
              const isActive = pathname === link.href;
              return (
                <Link key={link.name} href={link.href}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 whitespace-nowrap
                    ${isActive
                      ? "bg-blue-600 text-white shadow-sm ring-2 ring-blue-200"
                      : "text-blue-600 hover:bg-blue-50 hover:text-blue-800 hover:shadow-sm"}`}>
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right: language + auth */}
          <div className="hidden md:flex items-center gap-2.5">
            <select
              aria-label="Select language"
              value={locale}
              onChange={e => setLocale(e.target.value as Locale)}
              className="text-[11px] font-bold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              {LOCALE_OPTIONS.map(opt => (
                <option key={opt.id} value={opt.id}>{opt.short}</option>
              ))}
            </select>
            {loggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setUserOpen(o => !o)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 hover:border-green-300 hover:bg-gray-50 transition-all group"
                >
                  {/* Avatar */}
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-600 to-emerald-500 flex items-center justify-center overflow-hidden shrink-0">
                    {profile.avatar
                      ? <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
                      : <span className="text-white text-[10px] font-extrabold">{initials}</span>
                    }
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-gray-800 leading-none">{profile.name || "My Account"}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${standpoint.badgeClass}`}>
                        {standpoint.emoji} {standpoint.shortLabel}
                      </span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${badge.cls}`}>{badge.label}</span>
                    </div>
                  </div>
                  <svg className={`w-3 h-3 text-gray-400 transition-transform ${userOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown */}
                {userOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50"
                    style={{ animation:"fadeDown 0.15s ease" }}>
                    <style>{`@keyframes fadeDown{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}`}</style>
                    <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                      <p className="text-xs font-bold text-gray-800 truncate">{profile.name || profile.email || standpoint.label}</p>
                      <p className="text-[10px] text-gray-400 truncate">{profile.email || standpoint.label}</p>
                      <div className="mt-2">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400 mb-1">Viewpoint</p>
                        <div className="grid grid-cols-2 gap-1">
                          {STANDPOINT_LIST.map(sp => (
                            <button
                              key={sp.id}
                              type="button"
                              onClick={() => setRole(sp.id)}
                              className={`text-[10px] font-semibold px-2 py-1 rounded-lg border text-left truncate transition-all ${
                                role === sp.id
                                  ? "border-green-500 bg-green-50 text-green-700"
                                  : "border-gray-200 text-gray-600 hover:border-green-300"
                              }`}
                            >
                              {sp.emoji} {sp.shortLabel}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                    {[
                      { emoji:"📊", label:"My Account",    href:"/account" },
                      { emoji:"🚜", label:"My Rentals",    href:"/account?tab=rentals" },
                      { emoji:"📄", label:"My Invoices",   href:"/account?tab=invoices" },
                      { emoji:"⭐", label:"My Plan",       href:"/account?tab=plan" },
                      { emoji:"📡", label:"Farm Dashboard",href:"/dashboard" },
                    ].map(item => (
                      <Link key={item.href} href={item.href}
                        onClick={() => setUserOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors">
                        <span>{item.emoji}</span>{item.label}
                      </Link>
                    ))}
                    <div className="border-t border-gray-100">
                      <button onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                        <span>🚪</span>Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/login"
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors">
                  Log in
                </Link>
                <Link href="/signup"
                  className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-bold hover:bg-green-700 transition-colors shadow-sm">
                  Sign up
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-blue-600 focus:outline-none text-2xl">
            {isOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-white shadow-lg px-4 pt-2 pb-4 space-y-1">
          {NAV_LINKS.map(link => {
            const isActive = pathname === link.href;
            return (
              <Link key={link.name} href={link.href}
                className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                  ${isActive ? "bg-blue-600 text-white shadow-md" : "text-blue-600 hover:bg-blue-50 hover:text-blue-800"}`}
                onClick={() => setIsOpen(false)}>
                {link.name}
              </Link>
            );
          })}
          <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
            {loggedIn ? (
              <>
                <Link href="/account" onClick={() => setIsOpen(false)}
                  className="block px-4 py-2.5 rounded-xl bg-green-600 text-white text-sm font-bold text-center">
                  👤 My Account
                </Link>
                <button onClick={() => { handleLogout(); setIsOpen(false); }}
                  className="block px-4 py-2.5 rounded-xl bg-gray-100 text-red-500 text-sm font-bold text-center">
                  🚪 Log Out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setIsOpen(false)}
                  className="block px-4 py-2 rounded-md bg-gray-200 text-gray-800 text-center text-sm font-semibold">
                  Log in
                </Link>
                <Link href="/signup" onClick={() => setIsOpen(false)}
                  className="block px-4 py-2 rounded-md bg-green-600 text-white text-center text-sm font-bold">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
