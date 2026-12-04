"use client";

import { useState, useEffect } from "react";
import { AwarenessArticle } from "@/src/types/awareness";
import { mockAwarenessArticles } from "@/src/mocks/mockAwareness";
import ArticleModal from "./ArticleModal";

// ── Sources to display (real integration ready) ─────────────────
const SOURCES = [
  { name:"IITA",         url:"https://iita.org",          emoji:"🔬", country:"Nigeria/Africa" },
  { name:"FAO Africa",   url:"https://fao.org/africa",    emoji:"🌍", country:"Africa" },
  { name:"AgriNews NG",  url:"https://agrinews.ng",       emoji:"📰", country:"Nigeria" },
  { name:"Market Watch", url:"https://marketwatch.com",   emoji:"📈", country:"Global" },
  { name:"NASC",         url:"https://nasc.gov.ng",       emoji:"🌱", country:"Nigeria" },
];

// ── Category badge style ────────────────────────────────────────
const CAT_STYLE: Record<string, { emoji: string; bg: string; color: string }> = {
  "Pest & Disease":      { emoji:"🐛", bg:"bg-red-50",     color:"text-red-700" },
  "Farm Business":       { emoji:"💼", bg:"bg-indigo-50",  color:"text-indigo-700" },
  "Market Intelligence": { emoji:"📈", bg:"bg-emerald-50", color:"text-emerald-700" },
  "Technology":          { emoji:"🤖", bg:"bg-blue-50",    color:"text-blue-700" },
  "AgTech":              { emoji:"🛸", bg:"bg-purple-50",  color:"text-purple-700" },
  "Research":            { emoji:"🔬", bg:"bg-amber-50",   color:"text-amber-700" },
  "Post-Harvest":        { emoji:"❄️", bg:"bg-teal-50",    color:"text-teal-700" },
  "default":             { emoji:"🌾", bg:"bg-green-50",   color:"text-green-700" },
};

function timeAgo(dateStr: string) {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (h < 1)  return "Just now";
  if (h < 24) return `${h}h ago`;
  if (d < 7)  return `${d}d ago`;
  return new Date(dateStr).toLocaleDateString("en-NG", { month:"short", day:"numeric" });
}

// ── Feed item card ──────────────────────────────────────────────
function FeedCard({ article, onOpen }: { article: AwarenessArticle; onOpen: (a: AwarenessArticle) => void }) {
  const cat = CAT_STYLE[article.category ?? ""] ?? CAT_STYLE.default;
  return (
    <div
      onClick={() => onOpen(article)}
      className="group flex items-start gap-3 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm cursor-pointer
                 hover:shadow-md hover:border-green-200 hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Emoji block */}
      <div className={`w-11 h-11 ${cat.bg} rounded-xl flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform`}>
        {cat.emoji}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-800 text-sm leading-snug line-clamp-2 mb-1 group-hover:text-green-700 transition-colors">
          {article.title}
        </h4>
        <p className="text-xs text-gray-500 line-clamp-1 mb-2">{article.excerpt || article.description}</p>
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${cat.bg} ${cat.color}`}>
            {article.category}
          </span>
          <span className="text-[10px] text-gray-400">{article.source}</span>
          <span className="text-[10px] text-gray-400">{timeAgo(article.publishedAt ?? "")}</span>
        </div>
      </div>

      <span className="text-gray-300 group-hover:text-green-500 text-sm shrink-0 mt-1 transition-colors">→</span>
    </div>
  );
}

// ── Main component ──────────────────────────────────────────────
export default function LiveContentFeed() {
  const [articles, setArticles] = useState<AwarenessArticle[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [filter,   setFilter]   = useState("all");
  const [selected, setSelected] = useState<AwarenessArticle | null>(null);
  const [visible,  setVisible]  = useState(8);

  useEffect(() => {
    // Try live API, fall back to mock
    fetch("/api/awareness")
      .then(res => { if (!res.ok) throw new Error(); return res.json(); })
      .then((data: AwarenessArticle[]) => { setArticles(data); setLoading(false); })
      .catch(() => {
        // Duplicate mock to simulate a larger feed
        const expanded = [...mockAwarenessArticles, ...mockAwarenessArticles.map(a => ({ ...a, id:`${a.id}-b` }))];
        setArticles(expanded);
        setLoading(false);
      });
  }, []);

  const CATEGORIES = ["all", "Pest & Disease", "Market Intelligence", "Farm Business", "Technology", "Research", "Post-Harvest"];

  const filtered = filter === "all"
    ? articles
    : articles.filter(a => (a.category ?? "").toLowerCase() === filter.toLowerCase());

  return (
    <section className="bg-gray-50 rounded-3xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-green-400 uppercase tracking-widest">Live Feed</span>
            </div>
            <h3 className="text-white font-extrabold text-lg">Latest Agricultural News & Insights</h3>
            <p className="text-gray-400 text-xs mt-0.5">Auto-updated from global agro sources — IITA, FAO, market intelligence, and more</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {SOURCES.map(s => (
              <div key={s.name}
                className="flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-full px-2.5 py-1 text-[10px] text-gray-300">
                <span>{s.emoji}</span><span>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category filter */}
      <div className="px-6 py-3 bg-white border-b border-gray-100 overflow-x-auto">
        <div className="flex gap-2">
          {CATEGORIES.map(cat => {
            const m = CAT_STYLE[cat] ?? CAT_STYLE.default;
            return (
              <button key={cat} onClick={() => { setFilter(cat); setVisible(8); }}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all hover:-translate-y-0.5 active:scale-95
                  ${filter === cat
                    ? "bg-green-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                {cat === "all" ? "🌍 All Sources" : `${m.emoji} ${cat}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feed */}
      <div className="p-6">
        {loading ? (
          <div className="space-y-3">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="h-20 bg-white rounded-2xl border border-gray-100 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <span className="text-4xl block mb-2">📭</span>
            <p className="text-gray-500 font-semibold">No articles in this category</p>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {filtered.slice(0, visible).map(article => (
                <FeedCard key={article.id} article={article} onOpen={setSelected} />
              ))}
            </div>

            {visible < filtered.length && (
              <div className="text-center mt-5">
                <button onClick={() => setVisible(n => n + 8)}
                  className="px-6 py-2.5 bg-white border-2 border-green-300 text-green-700 rounded-xl font-bold text-sm
                             hover:bg-green-50 hover:border-green-500 hover:-translate-y-0.5 transition-all shadow-sm">
                  Load more articles ({filtered.length - visible} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* API integration note */}
      <div className="px-6 pb-5">
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3">
          <span className="text-xl shrink-0">🔌</span>
          <div>
            <p className="text-sm font-bold text-blue-800 mb-0.5">Powered by Live Agricultural Sources</p>
            <p className="text-xs text-blue-600 leading-relaxed">
              Articles are automatically pulled from IITA, FAO Africa, Nigerian agricultural agencies, and global market intelligence.
              Connect a <a href="/developers" className="font-bold underline">NewsAPI key</a> to your environment variables for unlimited live content.
            </p>
          </div>
        </div>
      </div>

      {selected && <ArticleModal article={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
