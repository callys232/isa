"use client";

import { useState } from "react";
import { RentalListing, RentalPeriod } from "@/src/types/rental";

interface RentalCardProps {
  listing: RentalListing;
  onView: (listing: RentalListing) => void;
  index?: number;
}

const PERIOD_SUFFIX: Record<RentalPeriod, string> = {
  daily: '/day',
  weekly: '/week',
  monthly: '/month',
};

const PERIOD_LABEL: Record<RentalPeriod, string> = {
  daily: 'Day',
  weekly: 'Week',
  monthly: 'Month',
};

function StarRow({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} className={`w-3 h-3 ${i <= Math.round(rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-[10px] text-gray-400 ml-0.5">({reviews})</span>
    </div>
  );
}

export default function RentalCard({ listing, onView, index = 0 }: RentalCardProps) {
  const [mode, setMode] = useState<'rent' | 'buy'>('rent');
  const [period, setPeriod] = useState<RentalPeriod>('daily');
  const [saved, setSaved] = useState(false);
  const [savePop, setSavePop] = useState(false);

  const price = mode === 'rent' ? listing.rentalPrice[period] : listing.purchasePrice;
  const suffix = mode === 'rent' ? PERIOD_SUFFIX[period] : '';
  const isAvailable = listing.status === 'available';

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSaved(!saved);
    setSavePop(true);
    setTimeout(() => setSavePop(false), 400);
  };

  return (
    <div
      className="group relative bg-white rounded-2xl border border-gray-100 shadow-md overflow-hidden cursor-pointer
                 hover:shadow-2xl hover:shadow-green-500/10 hover:border-green-200 hover:-translate-y-1.5
                 transition-all duration-300"
      style={{ animationDelay: `${index * 60}ms` }}
      onClick={() => onView(listing)}
    >
      {/* Visual / Header */}
      <div className={`relative h-44 bg-gradient-to-br ${listing.gradient} flex items-center justify-center overflow-hidden`}>
        {/* Subtle pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
          <circle cx="170" cy="40" r="80" fill="white" />
          <circle cx="30" cy="160" r="60" fill="white" />
        </svg>

        {/* Main emoji */}
        <span className="text-7xl drop-shadow-lg relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-2">
          {listing.emoji}
        </span>

        {/* Featured badge */}
        {listing.featured && (
          <div className="absolute top-3 left-3 z-20">
            <span className="bg-amber-400 text-amber-900 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
              ⭐ Featured
            </span>
          </div>
        )}

        {/* Commission badge */}
        <div className="absolute top-3 right-10 z-20">
          <span className="bg-black/30 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
            ISA earns {listing.commissionRate}%
          </span>
        </div>

        {/* Save button */}
        <button
          onClick={handleSave}
          className={`absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white
                      flex items-center justify-center shadow-sm
                      hover:scale-110 active:scale-90 transition-all duration-150
                      ${savePop ? 'scale-125' : ''}`}
        >
          <span className={`text-sm transition-all duration-200 ${saved ? 'scale-110' : ''}`}>
            {saved ? '❤️' : '🤍'}
          </span>
        </button>

        {/* Bottom left: status */}
        <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5">
          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm
            ${listing.status === 'available'
              ? 'bg-green-500 text-white'
              : listing.status === 'rented'
              ? 'bg-red-400 text-white'
              : 'bg-amber-400 text-amber-900'}`}>
            {listing.status === 'available' ? '● Available' : listing.status === 'rented' ? '● Rented' : '● Maintenance'}
          </span>
          {listing.operatorIncluded && (
            <span className="bg-blue-500/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
              👷 Operator
            </span>
          )}
        </div>

        {/* Bottom right: units */}
        <div className="absolute bottom-3 right-3 z-20">
          <span className="bg-white/80 text-gray-700 text-[10px] font-semibold px-2 py-0.5 rounded-full">
            {listing.availableUnits} unit{listing.availableUnits > 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-bold text-gray-800 text-sm leading-tight mb-3 line-clamp-2 group-hover:text-green-700 transition-colors duration-200">
          {listing.title}
        </h3>

        {/* Rent / Buy toggle */}
        <div
          className="flex bg-gray-100 rounded-xl p-0.5 mb-3 relative"
          onClick={e => e.stopPropagation()}
        >
          <div
            className={`absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded-[10px] shadow-sm transition-all duration-200
              ${mode === 'rent' ? 'left-0.5 bg-green-600' : 'left-[calc(50%+2px)] bg-blue-600'}`}
          />
          {(['rent', 'buy'] as const).map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`relative z-10 flex-1 py-1.5 rounded-[10px] text-xs font-bold transition-colors duration-200
                ${mode === m ? 'text-white' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {m === 'rent' ? '🔄 Rent' : '🛒 Buy'}
            </button>
          ))}
        </div>

        {/* Period selector (rent mode only) */}
        {mode === 'rent' && (
          <div className="flex gap-1 mb-3" onClick={e => e.stopPropagation()}>
            {(['daily', 'weekly', 'monthly'] as RentalPeriod[]).map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`flex-1 py-1 rounded-lg text-[10px] font-semibold transition-all duration-150 active:scale-95
                  ${period === p
                    ? 'bg-green-100 text-green-700 border border-green-300 shadow-sm'
                    : 'bg-gray-50 text-gray-500 border border-gray-200 hover:border-green-200 hover:text-green-600'
                  }`}
              >
                {PERIOD_LABEL[p]}
              </button>
            ))}
          </div>
        )}

        {/* Price display */}
        <div className="flex items-baseline gap-1.5 mb-3">
          <span className={`text-2xl font-extrabold transition-colors duration-200 ${mode === 'rent' ? 'text-green-700' : 'text-blue-700'}`}>
            ₦{price.toLocaleString()}
          </span>
          {suffix && <span className="text-xs text-gray-400 font-medium">{suffix}</span>}
          {mode === 'buy' && (
            <span className="ml-auto text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
              outright
            </span>
          )}
        </div>

        {/* Deposit note */}
        {mode === 'rent' && (
          <p className="text-[10px] text-amber-600 bg-amber-50 rounded-lg px-2.5 py-1.5 mb-3 border border-amber-100">
            ⚠️ Refundable deposit: ₦{listing.depositRequired.toLocaleString()}
          </p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {listing.tags.slice(0, 2).map(tag => (
            <span key={tag}
              className="bg-gray-100 text-gray-600 text-[10px] font-medium px-2 py-0.5 rounded-full
                         hover:bg-green-100 hover:text-green-700 transition-colors duration-150">
              {tag}
            </span>
          ))}
          {listing.deliveryAvailable && (
            <span className="bg-emerald-50 text-emerald-700 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-100">
              🚚 Delivery
            </span>
          )}
        </div>

        {/* Provider row */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3 mb-3">
          <div>
            <div className="flex items-center gap-1 text-xs font-semibold text-gray-700">
              {listing.provider.verified && (
                <span className="text-blue-500 text-xs">✓</span>
              )}
              <span className="truncate max-w-[110px]">{listing.provider.name}</span>
            </div>
            <StarRow rating={listing.rating} reviews={listing.reviews} />
          </div>
          <div className="text-right">
            <div className="text-[10px] text-gray-400">📍 {listing.state}</div>
            <div className="text-[10px] text-green-600 font-medium">⚡ {listing.provider.responseTime}</div>
          </div>
        </div>

        {/* CTA button */}
        <button
          onClick={e => { e.stopPropagation(); onView(listing); }}
          disabled={!isAvailable}
          className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200
            hover:shadow-lg hover:-translate-y-0.5 active:scale-95 active:translate-y-0
            ${!isAvailable
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : mode === 'rent'
              ? 'bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600 shadow-md shadow-green-500/20'
              : 'bg-gradient-to-r from-blue-600 to-indigo-500 text-white hover:from-blue-700 hover:to-indigo-600 shadow-md shadow-blue-500/20'
            }`}
        >
          {!isAvailable
            ? '⏳ Currently Unavailable'
            : mode === 'rent'
            ? '🔄 Rent This Equipment'
            : '🛒 Buy Now'
          }
        </button>
      </div>

      {/* Shine overlay on hover */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'linear-gradient(135deg, transparent 60%, rgba(255,255,255,0.04) 100%)' }}
      />
    </div>
  );
}
