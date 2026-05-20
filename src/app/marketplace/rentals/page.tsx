"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { RentalListing } from "@/src/types/rental";
import { mockRentals } from "@/src/mocks/mockRentals";
import RentalHero, { RentalFilter } from "@/src/components/marketplace/rental/RentalHero";
import RentalGrid from "@/src/components/marketplace/rental/RentalGrid";
import RentalDetailModal from "@/src/components/marketplace/rental/RentalDetailModal";
import LocationSelector, { LocationValue } from "@/src/forms/LocationSelector";

// ── Lead Capture Section ────────────────────────────────────────────
function LeadCaptureSection() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', equipment: '', period: 'daily' });
  const [location, setLocation] = useState<LocationValue>({ country: '', countryCode: '', state: '', city: '', display: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setSubmitted(true); setLoading(false); }, 1400);
  };

  return (
    <section className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-700 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/15 text-white text-xs font-bold px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            Get a Custom Quote — Free, No Obligation
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Can&apos;t Find What You Need?
          </h2>
          <p className="text-green-200 max-w-xl mx-auto">
            Tell us what equipment you need and we&apos;ll match you with verified providers in your state within 2 hours.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-3xl p-10 text-center shadow-2xl max-w-lg mx-auto"
            style={{ animation: 'modalPop 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}>
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">✅</div>
            <h3 className="text-2xl font-extrabold text-gray-800 mb-2">Request Received!</h3>
            <p className="text-gray-500 text-sm mb-6">
              Our team will reach you via WhatsApp/SMS within 2 hours with provider matches in your state.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/marketplace"
                className="px-5 py-2.5 bg-green-600 text-white rounded-xl font-bold text-sm hover:bg-green-700 transition-all hover:-translate-y-0.5">
                Browse Marketplace
              </Link>
              <button onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 border-2 border-gray-200 text-gray-600 rounded-xl font-bold text-sm hover:border-gray-400 transition-all">
                Submit Another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <h3 className="font-extrabold text-gray-800 text-lg mb-0.5">Request Equipment Quote</h3>
              <p className="text-xs text-gray-400">We&apos;ll match you with providers in your state — usually within 2 hours</p>
            </div>

            {[
              { k: 'name',      label: 'Your Full Name',     type: 'text',  placeholder: 'e.g. Emeka Nwosu',         col: 1 },
              { k: 'phone',     label: 'WhatsApp / Phone',   type: 'tel',   placeholder: '+234 800 000 0000',         col: 1 },
              { k: 'email',     label: 'Email (optional)',    type: 'email', placeholder: 'you@email.com',             col: 1 },
            ].map(({ k, label, type, placeholder, col }) => (
              <div key={k} className={col === 2 ? 'sm:col-span-2' : ''}>
                <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
                <input
                  type={type}
                  placeholder={placeholder}
                  value={form[k as keyof typeof form]}
                  onChange={e => update(k, e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white
                             focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors"
                  required={k !== 'email'}
                />
              </div>
            ))}

            <div className="sm:col-span-2">
              <LocationSelector
                label="Your Location"
                required
                value={location}
                onChange={setLocation}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Rental Period</label>
              <select value={form.period} onChange={e => update('period', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white
                           focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors">
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="purchase">I want to buy</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Equipment Needed</label>
              <textarea
                value={form.equipment}
                onChange={e => update('equipment', e.target.value)}
                placeholder="Describe what you need e.g. 75HP tractor for 20 acres land prep in Kaduna, starting Monday..."
                rows={3}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white resize-none
                           focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors"
              />
            </div>

            <div className="sm:col-span-2">
              <button type="submit" disabled={loading}
                className={`w-full py-4 rounded-xl font-extrabold text-sm transition-all duration-200 shadow-lg
                  hover:shadow-xl hover:-translate-y-0.5 active:scale-95
                  ${loading
                    ? 'bg-green-400 cursor-wait text-white'
                    : 'bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600'}`}>
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting your request…
                  </span>
                ) : '🚜 Get Free Provider Matches →'}
              </button>
              <p className="text-center text-xs text-gray-400 mt-2">
                No spam. We only contact you with relevant provider matches.
              </p>
            </div>
          </form>
        )}
      </div>

      <style>{`
        @keyframes modalPop {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
}

// ── Provider CTA ────────────────────────────────────────────────────
function ProviderCTA() {
  return (
    <section className="bg-white border-t border-gray-100 py-12 px-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6">
        <div className="flex-1">
          <h3 className="text-xl font-extrabold text-gray-800 mb-1">Own Farm Equipment?</h3>
          <p className="text-gray-500 text-sm">
            List your tractors, trucks, sprayers, or cold storage on ISA and earn rental income from verified farmers nationwide.
            ISA handles bookings, payment protection, and marketing.
          </p>
          <div className="flex flex-wrap gap-3 mt-3 text-xs text-gray-500">
            {['✅ Verified farmers only', '💰 Guaranteed payments', '📞 Dedicated support', '📊 Dashboard analytics'].map(b => (
              <span key={b}>{b}</span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
          <Link href="/marketplace/rentals/list-equipment"
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-bold text-sm text-center
                       hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 shadow-md">
            🏭 List Your Equipment
          </Link>
          <Link href="/marketplace"
            className="px-6 py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-bold text-sm text-center
                       hover:border-green-400 hover:text-green-700 transition-all duration-200">
            Browse Marketplace
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── Main Page ───────────────────────────────────────────────────────
export default function RentalsPage() {
  const [category, setCategory] = useState<RentalFilter>('all');
  const [search, setSearch]     = useState('');
  const [sortBy, setSortBy]     = useState('featured');
  const [selected, setSelected] = useState<RentalListing | null>(null);

  const filtered = useMemo(() => {
    let list = [...mockRentals];

    if (category !== 'all') list = list.filter(l => l.category === category);

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(l =>
        l.title.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.tags.some(t => t.toLowerCase().includes(q)) ||
        l.state.toLowerCase().includes(q) ||
        l.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'featured')    list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    if (sortBy === 'price-asc')   list.sort((a, b) => a.rentalPrice.daily - b.rentalPrice.daily);
    if (sortBy === 'price-desc')  list.sort((a, b) => b.rentalPrice.daily - a.rentalPrice.daily);
    if (sortBy === 'rating')      list.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'rentals')     list.sort((a, b) => b.totalRentals - a.totalRentals);

    return list;
  }, [category, search, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* JSON-LD structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Farm Equipment Rental — ISA Platform Nigeria",
            "description": "Rent or buy tractors, drones, sprayers, trucks, and farm implements in Nigeria",
            "url": "https://isa-platform.ng/marketplace/rentals",
            "numberOfItems": mockRentals.length,
            "itemListElement": mockRentals.slice(0, 5).map((r, i) => ({
              "@type": "ListItem",
              "position": i + 1,
              "name": r.title,
              "description": r.description,
            })),
          })
        }}
      />

      {/* Breadcrumb + user links */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-green-600 transition-colors">Home</Link>
            <span>/</span>
          <Link href="/marketplace" className="hover:text-green-600 transition-colors">Marketplace</Link>
          <span>/</span>
          <span className="text-gray-800 font-semibold">Equipment Rental</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/marketplace/rentals/my-rentals"
              className="text-xs font-semibold text-green-700 hover:underline flex items-center gap-1">
              📋 My Rentals
            </Link>
            <Link href="/marketplace/rentals/list-equipment"
              className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700 transition-all shadow-sm hover:-translate-y-0.5">
              + List Equipment
            </Link>
          </div>
        </div>
      </div>

      {/* Hero */}
      <RentalHero
        onSearch={setSearch}
        onCategory={setCategory}
        activeCategory={category}
        totalListings={mockRentals.length}
        totalRentals={mockRentals.reduce((s, r) => s + r.totalRentals, 0)}
      />

      {/* Listings grid */}
      <RentalGrid
        listings={filtered}
        onView={setSelected}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* Lead capture */}
      <LeadCaptureSection />

      {/* Provider CTA */}
      <ProviderCTA />

      {/* Detail modal */}
      {selected && (
        <RentalDetailModal
          listing={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
