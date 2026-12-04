"use client";

import { useEffect, useState, useMemo } from "react";
import { AwarenessArticle } from "@/src/types/awareness";
import { mockAwarenessArticles } from "@/src/mocks/mockAwareness";
import FeaturedArticleCard from "./featuredArticleCard";
import MainArticleCard from "./mainArticleCard";
import ArticleModal from "./ArticleModal";
import LiveContentFeed from "./LiveContentFeed";

const CATEGORIES = ["All", "Pest & Disease", "Market Intelligence", "Farm Business", "Technology", "Research", "Post-Harvest", "AgTech"];

const CAT_EMOJI: Record<string, string> = {
  "All": "🌍", "Pest & Disease":"🐛", "Market Intelligence":"📈",
  "Farm Business":"💼", "Technology":"🤖", "Research":"🔬",
  "Post-Harvest":"❄️", "AgTech":"🛸",
};

export default function AwarenessBlog() {
  const [articles, setArticles] = useState<AwarenessArticle[]>([]);
  const [saved,    setSaved]    = useState<string[]>([]);
  const [filter,   setFilter]   = useState("All");
  const [search,   setSearch]   = useState("");
  const [selected, setSelected] = useState<AwarenessArticle | null>(null);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    fetch("/api/awareness")
      .then(res => { if (!res.ok) throw new Error(); return res.json(); })
      .then((data: AwarenessArticle[]) => { setArticles(data); setLoading(false); })
      .catch(() => { setArticles(mockAwarenessArticles); setLoading(false); });
  }, []);

  const handleSave = (article: AwarenessArticle) => {
    setSaved(prev => prev.includes(article.id)
      ? prev.filter(id => id !== article.id)
      : [...prev, article.id]
    );
  };

  const filtered = useMemo(() => {
    let list = articles;
    if (filter !== "All") list = list.filter(a => (a.category ?? "").toLowerCase() === filter.toLowerCase());
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(a =>
        a.title.toLowerCase().includes(q) ||
        (a.description ?? "").toLowerCase().includes(q) ||
        (a.excerpt ?? "").toLowerCase().includes(q)
      );
    }
    return list;
  }, [articles, filter, search]);

  const featured = filtered.slice(0, 3);
  const rest     = filtered.slice(3);

  return (
    <div className="bg-white">
      {/* ── Section header ── */}
      <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 overflow-hidden py-14 px-6">
        <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice">
          <circle cx="1100" cy="50"  r="200" fill="white" />
          <circle cx="100"  cy="250" r="150" fill="white" />
          <circle cx="600"  cy="150" r="80"  fill="white" />
        </svg>
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-bold px-4 py-2 rounded-full mb-5">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Agricultural Articles & Research
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 leading-tight">
            Stay Informed. Farm Better.
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed mb-8">
            In-depth agricultural articles, market research, pest management guides, and success stories — curated for modern farmers.
          </p>

          {/* Search */}
          <div className="flex gap-2 max-w-lg mx-auto">
            <div className="flex-1 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search articles — topics, crops, markets…"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-500
                           focus:outline-none focus:ring-2 focus:ring-green-400 focus:bg-white/15 text-sm transition-all"
              />
            </div>
            {search && (
              <button onClick={() => setSearch("")}
                className="px-4 py-3 bg-white/10 border border-white/20 text-white rounded-xl text-sm font-semibold hover:bg-white/20 transition-all">
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Category filter bar ── */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 overflow-x-auto">
          <div className="flex gap-2 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all hover:-translate-y-0.5 active:scale-95
                  ${filter === cat
                    ? "bg-green-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                <span>{CAT_EMOJI[cat] ?? "📋"}</span>
                {cat}
              </button>
            ))}
            <div className="ml-auto shrink-0 flex items-center pl-4 border-l border-gray-200">
              <span className="text-xs text-gray-400 whitespace-nowrap">{filtered.length} articles</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1,2,3].map(i => (
              <div key={i} className="h-72 bg-gray-100 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-6xl block mb-4">📭</span>
            <h3 className="text-xl font-bold text-gray-700 mb-2">No articles found</h3>
            <p className="text-gray-500 text-sm mb-4">Try a different category or search term.</p>
            <button onClick={() => { setFilter("All"); setSearch(""); }}
              className="px-5 py-2.5 bg-green-600 text-white rounded-xl font-bold text-sm hover:bg-green-700 transition-all">
              Clear filters
            </button>
          </div>
        ) : (
          <>
            {/* ── Featured articles grid ── */}
            {featured.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <h3 className="text-xl font-extrabold text-gray-800">⭐ Featured Articles</h3>
                  <div className="flex-1 h-px bg-gray-100" />
                  <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">{featured.length} articles</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {featured.map(a => (
                    <FeaturedArticleCard key={a.id} article={a} onOpen={setSelected} />
                  ))}
                </div>
              </div>
            )}

            {/* ── All articles ── */}
            {rest.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <h3 className="text-xl font-extrabold text-gray-800">📰 All Articles</h3>
                  <div className="flex-1 h-px bg-gray-100" />
                  <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">{rest.length} articles</span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {rest.map(a => (
                    <MainArticleCard
                      key={a.id}
                      article={a}
                      onSave={handleSave}
                      saved={saved.includes(a.id)}
                      onOpen={setSelected}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* ── Live auto-content feed ── */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
              <h3 className="text-xl font-extrabold text-gray-800">Live Agricultural Feed</h3>
            </div>
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">Auto-updated</span>
          </div>
          <LiveContentFeed />
        </div>

        {/* ── Saved articles ── */}
        {saved.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <h3 className="text-lg font-extrabold text-amber-800">❤️ Saved Articles</h3>
              <span className="text-xs bg-amber-100 text-amber-700 font-bold px-2.5 py-1 rounded-full">{saved.length} saved</span>
              <button onClick={() => setSaved([])}
                className="ml-auto text-xs text-amber-600 hover:underline font-semibold">Clear all</button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {articles.filter(a => saved.includes(a.id)).map(a => (
                <MainArticleCard
                  key={a.id} article={a} saved onSave={handleSave} onOpen={setSelected}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── Newsletter ── */}
        <div className="bg-gradient-to-r from-green-700 to-emerald-600 rounded-3xl p-8 text-center text-white">
          <div className="text-4xl mb-3">📬</div>
          <h3 className="text-2xl font-extrabold mb-2">Weekly Farm Intelligence Digest</h3>
          <p className="text-green-200 text-sm mb-6 max-w-md mx-auto">
            Get the top 5 agricultural articles, market prices, and crop alerts every week — straight to your WhatsApp or email.
          </p>
          <form onSubmit={e => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="tel" placeholder="WhatsApp number"
              className="flex-1 px-4 py-3 rounded-xl bg-white/15 border border-white/30 text-white placeholder-green-300
                         focus:outline-none focus:ring-2 focus:ring-white/50 text-sm" />
            <button type="submit"
              className="px-6 py-3 bg-white text-green-700 rounded-xl font-extrabold text-sm hover:bg-green-50 transition-all shadow-md hover:-translate-y-0.5 active:scale-95">
              Subscribe Free
            </button>
          </form>
        </div>
      </div>

      {/* Article reader modal */}
      {selected && <ArticleModal article={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
