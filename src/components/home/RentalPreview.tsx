"use client";

import Link from "next/link";
import { mockRentals } from "@/src/mocks/mockRentals";
import { useStandpoint } from "@/src/context/UserContext";

const FEATURED = mockRentals.filter(r => r.featured).slice(0, 4);

const HIGHLIGHTS = [
  { emoji: '🚜', title: 'Tractors & Tillers', desc: 'From ₦15,000/day', href: '/marketplace/rentals?cat=tractor' },
  { emoji: '🛸', title: 'Agricultural Drones', desc: '15 acres/hour', href: '/marketplace/rentals?cat=drone' },
  { emoji: '🚛', title: 'Farm Trucks', desc: 'With driver + GPS', href: '/marketplace/rentals?cat=truck' },
  { emoji: '❄️', title: 'Cold Storage', desc: 'Cut spoilage 85%', href: '/marketplace/rentals?cat=storage' },
  { emoji: '💧', title: 'Irrigation Kits', desc: '60% water savings', href: '/marketplace/rentals?cat=irrigation' },
  { emoji: '📦', title: 'Full Logistics', desc: 'Farm to market', href: '/marketplace/rentals?cat=logistics' },
];

export default function RentalPreview() {
  const { role } = useStandpoint();
  const isOwner = role === "equipment_owner";

  return (
    <section className="py-16 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-xs font-bold px-4 py-1.5 rounded-full mb-3">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
              NEW — Equipment Rental Hub
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              🚜 Nigeria&apos;s Farm Equipment
              <span className="block text-green-700">Rental &amp; Logistics Hub</span>
            </h2>
            <p className="text-gray-500 text-base mt-2 max-w-xl">
              Rent tractors, drones, cold storage, trucks &amp; more.
              <strong className="text-gray-700"> Daily · Weekly · Monthly.</strong> Verified providers across 36 states.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap shrink-0">
            {isOwner ? (
              <>
                <Link href="/marketplace/rentals/my-rentals"
                  className="px-5 py-3 bg-white text-green-700 border border-green-300 rounded-xl font-bold text-sm hover:bg-green-50 transition-all">
                  Manage My Rentals
                </Link>
                <Link href="/marketplace/rentals/list-equipment"
                  className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-bold text-sm
                             hover:from-amber-600 hover:to-orange-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 shadow-md">
                  List Your Equipment →
                </Link>
              </>
            ) : (
              <Link href="/marketplace/rentals"
                className="shrink-0 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-bold text-sm
                           hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 shadow-md">
                Browse All Equipment →
              </Link>
            )}
          </div>
        </div>

        {/* Category quick links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {HIGHLIGHTS.map(h => (
            <Link key={h.title} href={h.href}
              className="group bg-white rounded-2xl border border-gray-100 p-4 text-center shadow-sm
                         hover:shadow-xl hover:border-green-200 hover:-translate-y-1.5
                         transition-all duration-300 cursor-pointer">
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">{h.emoji}</div>
              <div className="font-bold text-gray-800 text-xs group-hover:text-green-700 transition-colors">{h.title}</div>
              <div className="text-[11px] text-gray-400 mt-0.5">{h.desc}</div>
            </Link>
          ))}
        </div>

        {/* Featured implements */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {FEATURED.map(item => (
            <Link key={item.id} href="/marketplace/rentals"
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-md
                         hover:shadow-2xl hover:shadow-green-500/10 hover:border-green-200 hover:-translate-y-1.5
                         transition-all duration-300">
              {/* Gradient header */}
              <div className={`h-36 bg-gradient-to-br ${item.gradient} flex items-center justify-center relative overflow-hidden`}>
                <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice">
                  <circle cx="170" cy="30" r="70" fill="white" />
                  <circle cx="30" cy="130" r="50" fill="white" />
                </svg>
                <span className="text-6xl drop-shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-300">
                  {item.emoji}
                </span>
                <div className="absolute top-3 left-3">
                  <span className="bg-amber-400 text-amber-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full">⭐ Featured</span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="bg-black/25 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                    ISA earns {item.commissionRate}%
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-gray-800 text-sm leading-tight line-clamp-2 mb-2 group-hover:text-green-700 transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-xs text-gray-400">Rent from</div>
                    <div className="text-lg font-extrabold text-green-700">
                      ₦{item.rentalPrice.daily.toLocaleString()}<span className="text-xs text-gray-400 font-normal">/day</span>
                    </div>
                  </div>
                  {item.operatorIncluded && (
                    <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-1 rounded-full border border-blue-100">
                      👷 Operator
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <svg key={i} className={`w-2.5 h-2.5 ${i <= Math.round(item.rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span>{item.rating}</span>
                  </span>
                  <span>📍 {item.state}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Trust strip */}
        <div className="bg-gradient-to-r from-green-700 to-emerald-600 rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-white font-extrabold text-lg">Ready to Rent or Buy?</p>
            <p className="text-green-200 text-sm mt-1">
              Transparent pricing · Verified providers · Nationwide delivery · 24/7 support
            </p>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <Link href="/marketplace/rentals"
              className="px-6 py-3 bg-white text-green-700 rounded-xl font-extrabold text-sm
                         hover:bg-green-50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 shadow-md">
              🚜 Browse Rentals
            </Link>
            <Link href="/signup"
              className="px-6 py-3 bg-white/20 text-white border border-white/30 rounded-xl font-bold text-sm
                         hover:bg-white/30 hover:-translate-y-0.5 transition-all duration-200">
              Create Free Account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
