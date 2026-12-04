"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  BILLABLE_CATEGORIES,
  BILLABLE_TOOLS,
  BillableCategoryId,
  NAIRA_PER_POINT,
} from "@/src/config/billables";
import { formatNaira } from "@/src/config/pricing";

export default function AgroBillableBuilder() {
  const [activeCategory, setActiveCategory] = useState<BillableCategoryId>("ai_crop");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [extraPoints, setExtraPoints] = useState<number>(0);

  const categoryTools = useMemo(
    () => BILLABLE_TOOLS.filter(t => t.category === activeCategory),
    [activeCategory]
  );

  const selectedTools = useMemo(
    () => BILLABLE_TOOLS.filter(t => selectedIds.includes(t.id)),
    [selectedIds]
  );

  const allCategorySelected =
    categoryTools.length > 0 && categoryTools.every(t => selectedIds.includes(t.id));

  const toggleTool = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAllCategory = () => {
    const catIds = categoryTools.map(t => t.id);
    if (allCategorySelected) {
      setSelectedIds(prev => prev.filter(id => !catIds.includes(id)));
    } else {
      setSelectedIds(prev => Array.from(new Set([...prev, ...catIds])));
    }
  };

  const basePoints = selectedTools.reduce((sum, t) => sum + t.points, 0);
  const totalPoints = basePoints + extraPoints;
  const totalNaira = totalPoints * NAIRA_PER_POINT;

  const activeCategoryMeta = BILLABLE_CATEGORIES.find(c => c.id === activeCategory);

  const checkoutHref = `/checkout?mode=bundle&points=${totalPoints}&amount=${totalNaira}&tools=${encodeURIComponent(
    selectedIds.join(",")
  )}`;

  return (
    <section className="max-w-7xl mx-auto mt-16 px-4 sm:px-0">
      {/* Header */}
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 mb-3">
          🧮 Pay-As-You-Use Agro Billable
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
          Build Your Custom Agro Tool Bundle
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl mx-auto">
          Don&apos;t want a full monthly plan? Pick only the exact AI, IoT, water-control, or farm tools you need —{" "}
          <strong>{formatNaira(NAIRA_PER_POINT)} per point</strong>, zero markup, no automatic renewal.
        </p>
      </div>

      {/* Category Pill Tabs */}
      <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Agro billable tool categories">
        {BILLABLE_CATEGORIES.map(cat => {
          const isActive = cat.id === activeCategory;
          const selectedInCat = BILLABLE_TOOLS.filter(
            t => t.category === cat.id && selectedIds.includes(t.id)
          ).length;

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-all flex items-center gap-1.5 ${
                isActive
                  ? "bg-gray-900 text-white border-gray-900 shadow-sm"
                  : "bg-white text-gray-700 border-gray-300 hover:border-green-500 hover:text-green-700"
              }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
              {selectedInCat > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                    isActive ? "bg-green-500 text-white" : "bg-green-100 text-green-700"
                  }`}
                >
                  {selectedInCat}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main 2-column layout: Tool Checklist + Sticky Bundle Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: Category Tool Checklist */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <h3 className="font-extrabold text-gray-900 text-sm sm:text-base flex items-center gap-2">
              <span>{activeCategoryMeta?.emoji}</span>
              <span>{activeCategoryMeta?.label}</span>
            </h3>
            <button
              type="button"
              onClick={toggleSelectAllCategory}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-900 hover:underline"
            >
              {allCategorySelected ? "Deselect all" : "Select all"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {categoryTools.map(tool => {
              const checked = selectedIds.includes(tool.id);
              return (
                <label
                  key={tool.id}
                  className={`flex items-start justify-between gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    checked
                      ? "bg-emerald-50/70 border-emerald-500 shadow-xs"
                      : "bg-gray-50/60 border-gray-200 hover:border-emerald-300 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleTool(tool.id)}
                      className="mt-0.5 w-4 h-4 rounded accent-emerald-600 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 leading-snug">{tool.name}</p>
                      <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">{tool.description}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-extrabold text-gray-800 block">{tool.points} pts</span>
                    <span className="text-[10px] text-gray-400">{formatNaira(tool.points * NAIRA_PER_POINT)}</span>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Right: Sticky Your Bundle Summary */}
        <div className="bg-white rounded-2xl border-2 border-gray-800 p-5 sm:p-6 shadow-md lg:sticky lg:top-24">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-extrabold text-gray-900 text-base">Your bundle</h3>
            {selectedTools.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedIds([]);
                  setExtraPoints(0);
                }}
                className="text-[11px] font-bold text-red-500 hover:underline"
              >
                Clear all
              </button>
            )}
          </div>

          {selectedTools.length === 0 ? (
            <p className="text-xs text-gray-400 leading-relaxed py-3 border-b border-gray-100 mb-4">
              Pick at least one agro tool to start building your bundle.
            </p>
          ) : (
            <div className="max-h-48 overflow-y-auto space-y-2 py-2 border-b border-gray-100 mb-4 pr-1">
              {selectedTools.map(t => (
                <div key={t.id} className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-gray-700 font-medium truncate">{t.name}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-bold text-gray-900">{t.points} pts</span>
                    <button
                      type="button"
                      onClick={() => toggleTool(t.id)}
                      className="text-gray-400 hover:text-red-500 font-bold"
                      aria-label={`Remove ${t.name}`}
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Extra points stepper */}
          <div className="mb-4">
            <p className="text-xs font-bold text-gray-800 mb-2">Extra points (optional)</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setExtraPoints(p => Math.max(0, p - 20))}
                disabled={extraPoints <= 0}
                className="w-8 h-8 rounded-lg border border-gray-300 bg-white text-gray-700 font-bold hover:bg-gray-100 disabled:opacity-40"
                aria-label="Decrease extra points"
              >
                −
              </button>
              <input
                type="number"
                min={0}
                step={20}
                value={extraPoints}
                onChange={e => setExtraPoints(Math.max(0, Number(e.target.value) || 0))}
                className="w-20 text-center py-1.5 border border-gray-300 rounded-lg text-xs font-extrabold text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="button"
                onClick={() => setExtraPoints(p => p + 20)}
                className="w-8 h-8 rounded-lg border border-gray-300 bg-white text-gray-700 font-bold hover:bg-gray-100"
                aria-label="Increase extra points"
              >
                +
              </button>
            </div>
            <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">
              A buffer for repeat AI scans or extra runs, on top of what your selected tools need.
            </p>
          </div>

          <p className="text-[11px] text-gray-400 leading-relaxed pb-4 border-b border-gray-200 mb-4">
            One-time purchase. Selected tool access and points are added after payment confirmation. No automatic renewal.
          </p>

          {/* Total */}
          <div className="flex items-baseline justify-between mb-4">
            <span className="text-xs font-bold text-gray-700">{totalPoints} points total</span>
            <span className="text-2xl font-extrabold text-gray-900">{formatNaira(totalNaira)}</span>
          </div>

          {totalPoints === 0 ? (
            <button
              type="button"
              disabled
              className="w-full py-3 rounded-xl bg-emerald-200 text-white font-bold text-sm cursor-not-allowed"
            >
              Get this bundle
            </button>
          ) : (
            <Link
              href={checkoutHref}
              className="block w-full text-center py-3 rounded-xl bg-emerald-600 text-white font-extrabold text-sm hover:bg-emerald-700 shadow-md hover:shadow-lg transition-all"
            >
              Get this bundle →
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
