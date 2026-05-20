"use client";

import { useState } from "react";
import { ImplementCategory } from "@/src/types/rental";

export type RentalFilter = ImplementCategory | 'all';

interface RentalHeroProps {
  onSearch: (q: string) => void;
  onCategory: (cat: RentalFilter) => void;
  activeCategory: RentalFilter;
  totalListings: number;
  totalRentals: number;
}

const categories: { key: RentalFilter; label: string; emoji: string }[] = [
  { key: 'all',        label: 'All',          emoji: '🏭' },
  { key: 'tractor',   label: 'Tractors',      emoji: '🚜' },
  { key: 'tiller',    label: 'Tillers',       emoji: '⚙️' },
  { key: 'sprayer',   label: 'Sprayers',      emoji: '💦' },
  { key: 'harvester', label: 'Harvesters',    emoji: '🌾' },
  { key: 'irrigation',label: 'Irrigation',    emoji: '💧' },
  { key: 'drone',     label: 'Drones',        emoji: '🛸' },
  { key: 'processing',label: 'Processing',    emoji: '⚗️' },
  { key: 'storage',   label: 'Cold Storage',  emoji: '❄️' },
  { key: 'planter',   label: 'Planters',      emoji: '🌿' },
  { key: 'truck',     label: 'Trucks',        emoji: '🚛' },
  { key: 'logistics', label: 'Logistics',     emoji: '📦' },
];

const stats = [
  { value: '50+', label: 'Farm Implements' },
  { value: '1,200+', label: 'Rentals Done' },
  { value: '36', label: 'States Covered' },
  { value: '98%', label: 'Satisfaction Rate' },
];

export default function RentalHero({
  onSearch, onCategory, activeCategory, totalListings, totalRentals
}: RentalHeroProps) {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <section className="relative bg-gradient-to-br from-green-800 via-green-700 to-emerald-600 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg className="absolute top-0 right-0 w-2/3 h-full opacity-5" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
          <circle cx="700" cy="50" r="200" fill="white" />
          <circle cx="600" cy="350" r="150" fill="white" />
          <circle cx="400" cy="150" r="80" fill="white" />
        </svg>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-14 pb-10">
        {/* Top badge */}
        <div className="flex justify-center mb-5">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white text-xs font-bold px-4 py-2 rounded-full border border-white/20">
            <span className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse" />
            <span>{totalListings} implements available · {totalRentals.toLocaleString()}+ successful rentals</span>
            <span className="bg-amber-400 text-amber-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full ml-1">
              Commission Transparent
            </span>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center mb-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-3">
            Nigeria's Farm Equipment
            <span className="block text-emerald-300">Rental & Marketplace</span>
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Rent tractors, drones, sprayers, cold storage, and trucks — or buy outright.
            Verified providers. Transparent pricing. Nationwide delivery.
          </p>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex gap-2 max-w-2xl mx-auto mb-8">
          <div className="flex-1 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              type="text"
              placeholder="Search tractors, sprayers, drones, trucks..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white shadow-lg text-gray-800 text-sm
                         focus:outline-none focus:ring-2 focus:ring-emerald-400 placeholder-gray-400"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3.5 rounded-xl bg-amber-400 text-amber-900 font-bold shadow-lg
                       hover:bg-amber-300 hover:shadow-xl hover:-translate-y-0.5
                       active:scale-95 transition-all duration-200 text-sm whitespace-nowrap"
          >
            Search
          </button>
        </form>

        {/* Stats bar */}
        <div className="flex justify-center gap-8 md:gap-14 mb-8">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-extrabold text-white">{s.value}</div>
              <div className="text-green-300 text-xs font-medium">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => onCategory(cat.key)}
              className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-all duration-200
                ${activeCategory === cat.key
                  ? 'bg-white text-green-800 shadow-lg scale-105'
                  : 'bg-white/15 text-white hover:bg-white/25 hover:scale-105 backdrop-blur-sm'
                }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Commission transparency bar */}
      <div className="relative bg-black/20 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-2.5 flex flex-wrap justify-center gap-5 text-xs text-green-200">
          {[
            ['🔒', 'Verified Providers'],
            ['💰', 'Commission-Transparent Pricing'],
            ['🚚', 'Delivery to Your Farm'],
            ['📋', 'Flexible Rental Terms'],
            ['🛡️', 'Damage Coverage Available'],
            ['📞', '24/7 Support'],
          ].map(([icon, label]) => (
            <span key={label as string} className="flex items-center gap-1.5 font-medium">
              <span>{icon}</span>{label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
