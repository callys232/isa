"use client";

import Link from "next/link";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";
import { BRAND } from "@/src/config/brand";

const LINKS = {
  Platform: [
    { name: "Marketplace",      href: "/marketplace" },
    { name: "Equipment Rental", href: "/marketplace/rentals" },
    { name: "AI Hub & Advisor", href: "/aiassistant" },
    { name: "Farm Dashboard",   href: "/dashboard" },
    { name: "Farm Schedule",    href: "/schedule" },
    { name: "Invoice",          href: "/invoice" },
    { name: "Awareness",        href: "/awareness" },
    { name: "Developer API",    href: "/developers" },
  ],
  Company: [
    { name: "Pricing",          href: "/premium" },
    { name: "Contact Us",       href: "/contact" },
    { name: "Privacy Policy",   href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center font-extrabold text-white text-sm">ISA</div>
            <span className="text-xl font-extrabold text-white">ISA Platform</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-5">
            {BRAND.shortDescription}
          </p>
          <div className="flex gap-3">
            <Link href="https://twitter.com/ISAPlatformNG" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors"><FaTwitter size={16} /></Link>
            <Link href="https://linkedin.com" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"><FaLinkedin size={16} /></Link>
            <Link href="https://facebook.com" className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"><FaFacebook size={16} /></Link>
          </div>
        </div>

        {/* Platform links */}
        <div>
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wide mb-4">Platform</h3>
          <ul className="space-y-2.5">
            {LINKS.Platform.map(l => (
              <li key={l.href}>
                <Link href={l.href}
                  className="text-sm text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block transition-transform">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company links */}
        <div>
          <h3 className="text-sm font-extrabold text-white uppercase tracking-wide mb-4">Company</h3>
          <ul className="space-y-2.5 mb-6">
            {LINKS.Company.map(l => (
              <li key={l.href}>
                <Link href={l.href}
                  className="text-sm text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block transition-transform">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="bg-white/5 rounded-xl p-4 border border-white/10 space-y-1.5">
            <p className="text-xs text-gray-300 font-semibold">🏢 CAC Reg: RC-1948201</p>
            <p className="text-xs text-gray-400">📧 {BRAND.email}</p>
            <p className="text-xs text-gray-400">📱 {BRAND.phone}</p>
            <p className="text-[11px] text-gray-400">📍 Hubs: Lagos · Abuja FCT · Kano · Ibadan · Enugu</p>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348004723276"}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-1 text-xs font-bold text-emerald-400 hover:text-emerald-300"
            >
              💬 Chat ISA Field Desk on WhatsApp →
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} {BRAND.legalName} All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms"   className="hover:text-white transition-colors">Terms</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
