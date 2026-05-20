"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { RentalListing, RentalPeriod } from "@/src/types/rental";
import { usePlan } from "@/src/context/UserContext";

interface RentalDetailModalProps {
  listing: RentalListing;
  onClose: () => void;
}

const PERIOD_LABELS: Record<RentalPeriod, string> = {
  daily: 'Per Day',
  weekly: 'Per Week',
  monthly: 'Per Month',
};

function AuthGateModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
        style={{ animation: 'modalPop 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-green-700 to-emerald-600 p-8 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4">🚜</div>
          <h2 className="text-2xl font-extrabold text-white mb-2">Join ISA to Rent Equipment</h2>
          <p className="text-green-200 text-sm">Access 50+ farm implements, trucks, and cold storage across Nigeria.</p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-3">
          <Link href="/signup"
            className="flex items-center gap-3 w-full px-5 py-3.5 bg-green-600 text-white rounded-xl font-bold text-sm
                       hover:bg-green-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 active:scale-95 shadow-md">
            <span className="text-xl">🌱</span>
            <div>
              <div>Create Free Account</div>
              <div className="text-green-200 text-xs font-normal">Sign up in 30 seconds — it&apos;s free</div>
            </div>
            <span className="ml-auto text-green-300">→</span>
          </Link>

          <Link href="/login"
            className="flex items-center gap-3 w-full px-5 py-3.5 bg-gray-100 text-gray-800 rounded-xl font-bold text-sm
                       hover:bg-gray-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 active:scale-95">
            <span className="text-xl">🔑</span>
            <div>
              <div>Log In to Your Account</div>
              <div className="text-gray-500 text-xs font-normal">Already a member? Welcome back</div>
            </div>
            <span className="ml-auto text-gray-400">→</span>
          </Link>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative text-center">
              <span className="bg-white px-3 text-xs text-gray-400">or explore without an account</span>
            </div>
          </div>

          {/* Alternative activities */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { emoji: '🛒', label: 'Marketplace', href: '/marketplace' },
              { emoji: '🤖', label: 'AI Advisor', href: '/ai-advisor' },
              { emoji: '📊', label: 'Dashboard', href: '/dashboard' },
            ].map(act => (
              <Link key={act.href} href={act.href}
                className="flex flex-col items-center gap-1.5 p-3 bg-gray-50 rounded-xl text-center
                           hover:bg-green-50 hover:border-green-200 border border-gray-200
                           hover:-translate-y-0.5 transition-all duration-150 group">
                <span className="text-2xl group-hover:scale-110 transition-transform">{act.emoji}</span>
                <span className="text-[11px] text-gray-600 font-semibold group-hover:text-green-700">{act.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RentalDetailModal({ listing, onClose }: RentalDetailModalProps) {
  const { plan } = usePlan();
  const isAuthenticated = plan !== 'free';

  const [mode, setMode] = useState<'rent' | 'buy'>('rent');
  const [period, setPeriod] = useState<RentalPeriod>('daily');
  const [days, setDays] = useState(1);
  const [showAuthGate, setShowAuthGate] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'includes'>('overview');

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const rentalCost = listing.rentalPrice[period] * days;
  const commission = Math.round((mode === 'rent' ? rentalCost : listing.purchasePrice) * listing.commissionRate / 100);
  const totalPayable = mode === 'rent'
    ? rentalCost + listing.depositRequired
    : listing.purchasePrice;

  const handleOrder = () => {
    if (!isAuthenticated) {
      setShowAuthGate(true);
      return;
    }
    setOrderPlaced(true);
  };

  const periodMultiplier: Record<RentalPeriod, number> = { daily: 1, weekly: 7, monthly: 30 };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
        style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
      >
        <div
          onClick={e => e.stopPropagation()}
          className="w-full max-w-4xl max-h-[95vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl
                     flex flex-col lg:flex-row"
          style={{ animation: 'modalPop 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}
        >
          {/* ── Left Panel ── */}
          <div className="lg:w-[55%] flex flex-col">
            {/* Visual header */}
            <div className={`relative h-56 sm:h-64 bg-gradient-to-br ${listing.gradient} flex items-center justify-center rounded-t-3xl lg:rounded-tl-3xl lg:rounded-tr-none overflow-hidden`}>
              <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice">
                <circle cx="350" cy="50" r="120" fill="white" />
                <circle cx="50" cy="230" r="90" fill="white" />
              </svg>
              <span className="text-8xl sm:text-9xl drop-shadow-2xl relative z-10">{listing.emoji}</span>

              {/* Close button */}
              <button onClick={onClose}
                className="absolute top-4 right-4 w-9 h-9 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full
                           flex items-center justify-center text-white transition-all hover:scale-110 active:scale-90">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Badges */}
              <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                {listing.featured && (
                  <span className="bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full shadow-md">⭐ Featured</span>
                )}
                <span className={`text-xs font-bold px-3 py-1 rounded-full shadow-md
                  ${listing.status === 'available' ? 'bg-green-500 text-white' : 'bg-red-400 text-white'}`}>
                  {listing.status === 'available' ? '● Available' : '● Unavailable'}
                </span>
                {listing.operatorIncluded && (
                  <span className="bg-blue-500/90 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">👷 Operator Incl.</span>
                )}
              </div>
            </div>

            {/* Tab nav */}
            <div className="flex border-b border-gray-100 bg-white px-6 pt-4">
              {(['overview', 'specs', 'includes'] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`mr-5 pb-3 text-sm font-semibold capitalize transition-all border-b-2
                    ${activeTab === tab
                      ? 'border-green-600 text-green-700'
                      : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="flex-1 p-6">
              {activeTab === 'overview' && (
                <>
                  <h2 className="text-xl font-extrabold text-gray-800 mb-2">{listing.title}</h2>
                  <div className="flex items-center gap-3 mb-4">
                    {[1,2,3,4,5].map(i => (
                      <svg key={i} className={`w-4 h-4 ${i <= Math.round(listing.rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-sm font-bold text-gray-700">{listing.rating}</span>
                    <span className="text-sm text-gray-400">({listing.reviews} reviews · {listing.totalRentals} rentals)</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{listing.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {listing.tags.map(tag => (
                      <span key={tag} className="bg-green-50 text-green-700 text-xs font-medium px-3 py-1 rounded-full border border-green-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                </>
              )}

              {activeTab === 'specs' && (
                <div className="grid grid-cols-2 gap-3">
                  {listing.specs.map(spec => (
                    <div key={spec.label} className="bg-gray-50 rounded-xl p-3 border border-gray-100 hover:border-green-200 hover:bg-green-50/50 transition-colors">
                      <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide mb-1">{spec.label}</div>
                      <div className="text-sm font-bold text-gray-800">{spec.value}</div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'includes' && (
                <div className="space-y-2">
                  <p className="text-sm text-gray-500 mb-3">Everything included with your rental:</p>
                  {listing.includes.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 bg-green-50 border border-green-100 rounded-xl px-4 py-2.5
                                           hover:border-green-300 hover:bg-green-100/50 transition-all duration-150">
                      <span className="w-5 h-5 bg-green-600 text-white rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Provider card */}
              <div className="mt-6 bg-gray-50 rounded-2xl p-4 border border-gray-100">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-lg">🏢</div>
                      <div>
                        <div className="font-bold text-gray-800 text-sm flex items-center gap-1">
                          {listing.provider.name}
                          {listing.provider.verified && (
                            <span className="text-blue-500 text-xs">✓</span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500">Member since {listing.provider.memberSince} · {listing.provider.state}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-500 pl-10">
                      <span>⭐ {listing.provider.rating} rating</span>
                      <span>🔄 {listing.provider.totalRentals} rentals</span>
                      <span>⚡ {listing.provider.responseTime}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowContact(!showContact)}
                    className="text-xs text-green-600 font-bold border border-green-300 rounded-lg px-3 py-1.5
                               hover:bg-green-50 transition-all shrink-0"
                  >
                    {showContact ? 'Hide' : 'Contact'}
                  </button>
                </div>
                {showContact && (
                  <div className="mt-3 pt-3 border-t border-gray-200 flex items-center gap-3">
                    <span className="text-sm font-mono text-gray-700">{listing.provider.phone}</span>
                    <span className="text-xs text-gray-400">📍 {listing.provider.location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ── Right Panel — Booking ── */}
          <div className="lg:w-[45%] bg-gray-50 border-t lg:border-t-0 lg:border-l border-gray-100 p-6 flex flex-col rounded-b-3xl lg:rounded-b-none lg:rounded-r-3xl">
            {orderPlaced ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mb-4 animate-bounce">✅</div>
                <h3 className="text-xl font-extrabold text-gray-800 mb-2">Request Submitted!</h3>
                <p className="text-sm text-gray-500 mb-4">
                  {listing.provider.name} will respond within {listing.provider.responseTime}.
                  You&apos;ll receive an SMS + email confirmation.
                </p>
                <div className="bg-green-50 rounded-xl p-4 w-full text-left border border-green-100 mb-6">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-500">Reference</span>
                    <span className="font-bold text-gray-800">ISA-{Math.random().toString(36).slice(2,8).toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-500">Mode</span>
                    <span className="font-bold capitalize">{mode}</span>
                  </div>
                  {mode === 'rent' && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Duration</span>
                      <span className="font-bold">{days} × {period}</span>
                    </div>
                  )}
                </div>
                <button onClick={onClose}
                  className="w-full py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all">
                  Done
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-lg font-extrabold text-gray-800 mb-1">Book This Equipment</h3>
                <p className="text-xs text-gray-500 mb-4">Choose rent or buy, set your period, and confirm.</p>

                {/* Rent / Buy toggle */}
                <div className="flex bg-white rounded-xl p-1 border border-gray-200 mb-4 shadow-sm">
                  {(['rent', 'buy'] as const).map(m => (
                    <button key={m} onClick={() => setMode(m)}
                      className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all duration-200
                        ${mode === m
                          ? m === 'rent'
                            ? 'bg-green-600 text-white shadow-md'
                            : 'bg-blue-600 text-white shadow-md'
                          : 'text-gray-500 hover:text-gray-700'}`}>
                      {m === 'rent' ? '🔄 Rent' : '🛒 Buy Outright'}
                    </button>
                  ))}
                </div>

                {mode === 'rent' ? (
                  <>
                    {/* Period selector */}
                    <div className="mb-4">
                      <label className="text-xs font-semibold text-gray-600 block mb-2">Rental Period</label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['daily', 'weekly', 'monthly'] as RentalPeriod[]).map(p => (
                          <button key={p} onClick={() => { setPeriod(p); setDays(periodMultiplier[p]); }}
                            className={`py-2.5 rounded-xl text-xs font-bold text-center transition-all border-2 hover:-translate-y-0.5 active:scale-95
                              ${period === p
                                ? 'border-green-500 bg-green-50 text-green-700 shadow-sm'
                                : 'border-gray-200 text-gray-600 hover:border-green-300 bg-white'}`}>
                            <div className="text-base mb-0.5">
                              {p === 'daily' ? '📅' : p === 'weekly' ? '📆' : '🗓️'}
                            </div>
                            {PERIOD_LABELS[p]}
                            <div className="text-[10px] font-normal text-gray-400 mt-0.5">
                              ₦{listing.rentalPrice[p].toLocaleString()}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="mb-4">
                      <label className="text-xs font-semibold text-gray-600 block mb-2">
                        Duration ({period === 'daily' ? 'days' : period === 'weekly' ? 'weeks' : 'months'})
                      </label>
                      <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-2">
                        <button onClick={() => setDays(d => Math.max(listing.minRentalDays, d - 1))}
                          className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-700 transition-all hover:scale-105 active:scale-90">
                          −
                        </button>
                        <span className="flex-1 text-center font-extrabold text-gray-800 text-lg">{days}</span>
                        <button onClick={() => setDays(d => Math.min(listing.maxRentalDays, d + 1))}
                          className="w-9 h-9 rounded-lg bg-green-100 hover:bg-green-200 text-green-700 flex items-center justify-center font-bold transition-all hover:scale-105 active:scale-90">
                          +
                        </button>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1">
                        Min: {listing.minRentalDays} · Max: {listing.maxRentalDays} {period === 'daily' ? 'days' : period === 'weekly' ? 'weeks' : 'months'}
                      </p>
                    </div>

                    {/* Price breakdown */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">₦{listing.rentalPrice[period].toLocaleString()} × {days}</span>
                        <span className="font-bold">₦{rentalCost.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Refundable deposit</span>
                        <span className="font-bold text-amber-600">₦{listing.depositRequired.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-400 border-t pt-2">
                        <span>ISA platform commission ({listing.commissionRate}%)</span>
                        <span>₦{commission.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between font-extrabold text-green-700 border-t pt-2">
                        <span>Total due now</span>
                        <span>₦{totalPayable.toLocaleString()}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Buy mode */
                  <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4 space-y-2 flex-1">
                    <div className="text-center py-4">
                      <div className="text-3xl font-extrabold text-blue-700 mb-1">
                        ₦{listing.purchasePrice.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">Outright purchase price</div>
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-400 border-t pt-3">
                      <span>ISA affiliate commission ({listing.commissionRate}%)</span>
                      <span>₦{commission.toLocaleString()}</span>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-3 text-xs text-blue-700 border border-blue-100 mt-2">
                      💡 Compare with {Math.ceil(listing.purchasePrice / listing.rentalPrice.monthly)} months rental (₦{(Math.ceil(listing.purchasePrice / listing.rentalPrice.monthly) * listing.rentalPrice.monthly).toLocaleString()}) — buying may save you money long-term.
                    </div>
                  </div>
                )}

                {/* Auth indicator */}
                {!isAuthenticated && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 flex items-start gap-2 text-xs text-amber-700">
                    <span className="shrink-0 mt-0.5">🔐</span>
                    <span>You need a free ISA account to confirm a rental. <Link href="/signup" className="font-bold underline">Sign up free →</Link></span>
                  </div>
                )}

                <button
                  onClick={handleOrder}
                  className={`w-full py-3.5 rounded-xl font-extrabold text-sm transition-all duration-200 shadow-lg
                    hover:shadow-xl hover:-translate-y-0.5 active:scale-95
                    ${mode === 'rent'
                      ? 'bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600'
                      : 'bg-gradient-to-r from-blue-600 to-indigo-500 text-white hover:from-blue-700 hover:to-indigo-600'
                    }`}
                >
                  {!isAuthenticated
                    ? mode === 'rent' ? '🔐 Sign Up to Rent' : '🔐 Sign Up to Buy'
                    : mode === 'rent' ? '🔄 Confirm Rental Request' : '🛒 Confirm Purchase'
                  }
                </button>

                <p className="text-[10px] text-gray-400 text-center mt-2">
                  No payment charged until provider confirms · Deposit refunded if unavailable
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {showAuthGate && <AuthGateModal onClose={() => setShowAuthGate(false)} />}

      <style>{`
        @keyframes modalPop {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);     }
        }
      `}</style>
    </>
  );
}
