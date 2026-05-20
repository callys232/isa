"use client";

import { RentalListing } from "@/src/types/rental";
import RentalCard from "./RentalCard";

interface RentalGridProps {
  listings: RentalListing[];
  onView: (listing: RentalListing) => void;
  sortBy: string;
  onSortChange: (s: string) => void;
}

const SORT_OPTIONS = [
  { value: 'featured',    label: '⭐ Featured' },
  { value: 'price-asc',  label: '₦ Lowest Price' },
  { value: 'price-desc', label: '₦ Highest Price' },
  { value: 'rating',     label: '⭐ Top Rated' },
  { value: 'rentals',    label: '🔄 Most Rented' },
];

export default function RentalGrid({ listings, onView, sortBy, onSortChange }: RentalGridProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <p className="text-sm font-semibold text-gray-700">
            <span className="text-green-700 font-extrabold">{listings.length}</span> implements found
          </p>
          <p className="text-xs text-gray-400">Rent daily, weekly, or monthly — or buy outright</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-gray-500 font-medium whitespace-nowrap">Sort by:</label>
          <select
            value={sortBy}
            onChange={e => onSortChange(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 font-semibold
                       focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors
                       cursor-pointer shadow-sm"
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      {listings.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="text-6xl mb-4">🔍</span>
          <h3 className="text-lg font-bold text-gray-700 mb-2">No implements found</h3>
          <p className="text-gray-400 text-sm max-w-xs">
            Try adjusting your search or category filter. New equipment is added weekly.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {listings.map((listing, i) => (
            <RentalCard
              key={listing.id}
              listing={listing}
              onView={onView}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Commission transparency footer */}
      <div className="mt-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-100 p-5 text-center">
        <h4 className="font-extrabold text-green-800 mb-1">💡 How ISA Earns</h4>
        <p className="text-sm text-green-700 max-w-xl mx-auto">
          ISA earns a transparent affiliate commission (8–15%) on every rental or purchase.
          This funds platform maintenance, support, and AI features — at no extra cost to you.
          The price you see is the price you pay.
        </p>
      </div>
    </div>
  );
}
