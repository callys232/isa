"use client";

import { useState, useMemo, useEffect } from "react";
import { Listing, ListingCategory } from "@/src/types/marketplace";
import { mockListings } from "@/src/mocks/mockMarketplace";
import type { InventoryItem } from "@/src/lib/inventoryStore";
import Link from "next/link";
import MarketplaceHero from "@/src/components/marketplace/MarketplaceHero";
import ListingGrid from "@/src/components/marketplace/ListingGrid";
import ListingDetailModal from "@/src/components/marketplace/ListingDetailModal";
import PostListingModal from "@/src/components/marketplace/PostListingModal";

export default function MarketplacePage() {
  const [category, setCategory] = useState<ListingCategory | 'all'>('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [selected, setSelected] = useState<Listing | null>(null);
  const [showPost, setShowPost] = useState(false);
  const [liveInventory, setLiveInventory] = useState<Listing[]>([]);

  const loadInventory = () => {
    fetch("/api/inventory")
      .then(r => r.json())
      .then(data => {
        if (data?.ok && Array.isArray(data.inventory)) {
          const mapped: Listing[] = (data.inventory as InventoryItem[])
            .filter(i => i.available && i.quantity > 0)
            .map(i => ({
              id: i.id,
              title: `${i.product} (Live Stock)`,
              category: i.product.toLowerCase().includes("catfish") ? "livestock" : "crops",
              price: i.priceNaira ?? 25000,
              unit: i.unit,
              minOrder: 1,
              availableQty: i.quantity,
              location: i.location,
              state: i.location.split(",").pop()?.trim() || "Nigeria",
              seller: {
                id: "live-seller",
                name: "ISA Verified Producer",
                rating: 4.9,
                totalSales: 48,
                verified: true,
                location: i.location,
                state: i.location,
                memberSince: "2024",
                phone: "+234 800 ISA FARM",
              },
              description: `Live stock synced via ${i.source.toUpperCase()} — ${i.quantity} ${i.unit} available now in ${i.location}.`,
              tags: ["live-stock", i.source, "escrow"],
              postedAt: i.updatedAt.slice(0, 10),
              escrow: true,
              verified: true,
              rating: 4.9,
              reviews: 18,
              status: "active",
              gradient: "from-emerald-500 to-green-600",
              emoji: i.emoji ?? "🌾",
            }));
          setLiveInventory(mapped);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const filtered = useMemo(() => {
    let list = [...liveInventory, ...mockListings];
    if (category !== 'all') list = list.filter(l => l.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(l =>
        l.title.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.tags.some(t => t.toLowerCase().includes(q)) ||
        l.state.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, search, sortBy, liveInventory]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero + Search + Categories */}
      <MarketplaceHero
        onSearch={setSearch}
        onCategory={setCategory}
        activeCategory={category}
        totalListings={mockListings.length}
      />

      {/* Rental CTA Banner */}
      <div className="bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-700 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <p className="text-white font-extrabold text-base flex items-center gap-2 justify-center sm:justify-start">
              🚜 NEW: Farm Equipment Rental & Logistics Hub
            </p>
            <p className="text-indigo-200 text-xs mt-0.5">
              Rent tractors, drones, cold storage, trucks & more. Daily · Weekly · Monthly. Verified providers across 36 states.
            </p>
          </div>
          <Link
            href="/marketplace/rentals"
            className="shrink-0 px-6 py-2.5 bg-white text-indigo-700 rounded-xl font-extrabold text-sm
                       hover:bg-indigo-50 hover:shadow-lg hover:-translate-y-0.5 active:scale-95
                       transition-all duration-200 shadow-md whitespace-nowrap"
          >
            Explore Rentals →
          </Link>
        </div>
      </div>

      {/* Trust Bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap justify-center gap-6 text-xs text-gray-600">
          {[['🔒', 'Escrow-Protected Payments'], ['✅', 'Verified Seller Profiles'], ['🚚', 'Nationwide Delivery Partners'], ['⭐', 'Buyer Ratings & Reviews'], ['📞', '24/7 Dispute Resolution']].map(([icon, label]) => (
            <span key={label as string} className="flex items-center gap-1.5 font-medium">
              <span>{icon}</span>{label}
            </span>
          ))}
        </div>
      </div>

      {/* Sell CTA Bar */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-500 py-3 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <p className="text-white text-sm font-medium">
            🌾 Are you a farmer, distributor, or agro-dealer? <span className="font-bold">List your products for free.</span>
          </p>
          <button
            onClick={() => setShowPost(true)}
            className="px-5 py-2 bg-white text-green-700 rounded-xl text-sm font-bold hover:bg-green-50 transition-all shadow-md shrink-0"
          >
            + Sell on Marketplace
          </button>
        </div>
      </div>

      {/* Listings */}
      <ListingGrid
        listings={filtered}
        onView={setSelected}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* Listing Detail Modal */}
      {selected && <ListingDetailModal listing={selected} onClose={() => setSelected(null)} />}

      {/* Post Listing Modal — Free for all farmers & sellers */}
      {showPost && <PostListingModal onClose={() => setShowPost(false)} onCreated={loadInventory} />}
    </div>
  );
}
