"use client";

import Link from "next/link";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

const LINKS = {
  Platform: [
    { name: "Marketplace",      href: "/marketplace" },
    { name: "Equipment Rental", href: "/marketplace/rentals" },
    { name: "AI Advisor",       href: "/ai-advisor" },
    { name: "AI Hub",           href: "/aiassistant" },
    { name: "Farm Dashboard",   href: "/dashboard" },
    { name: "Schedule",         href: "/schedule" },
    { name: "Invoice",          href: "/invoice" },
    { name: "Awareness",        href: "/awareness" },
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
            Nigeria&apos;s intelligent agricultural SaaS platform — AI advisory, farm management, agro marketplace, equipment rental, and IoT dashboards for 36 states.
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
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <p className="text-xs text-gray-400 mb-2">📧 support@isa-platform.ng</p>
            <p className="text-xs text-gray-400">📱 +234 800 ISA FARM</p>
            <p className="text-xs text-gray-500 mt-2">Lagos, Nigeria · Remote-first</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} ISA Technologies Ltd. All rights reserved.</p>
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
