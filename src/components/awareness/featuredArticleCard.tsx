"use client";

import { useState } from "react";
import { AwarenessArticle } from "@/src/types/awareness";

const CATEGORY_STYLE: Record<string, { gradient: string; emoji: string; badge: string }> = {
  "Pest & Disease":     { gradient:"from-red-500 to-orange-400",    emoji:"🐛", badge:"bg-red-100 text-red-700" },
  "Farm Business":      { gradient:"from-indigo-600 to-violet-500",  emoji:"💼", badge:"bg-indigo-100 text-indigo-700" },
  "Market Intelligence":{ gradient:"from-emerald-600 to-teal-500",   emoji:"📈", badge:"bg-emerald-100 text-emerald-700" },
  "Technology":         { gradient:"from-blue-600 to-cyan-500",      emoji:"🤖", badge:"bg-blue-100 text-blue-700" },
  "AgTech":             { gradient:"from-purple-600 to-pink-500",    emoji:"🛸", badge:"bg-purple-100 text-purple-700" },
  "Research":           { gradient:"from-amber-500 to-yellow-400",   emoji:"🔬", badge:"bg-amber-100 text-amber-700" },
  "Post-Harvest":       { gradient:"from-green-600 to-emerald-500",  emoji:"❄️", badge:"bg-green-100 text-green-700" },
  "default":            { gradient:"from-green-700 to-emerald-600",  emoji:"🌾", badge:"bg-green-100 text-green-700" },
};

function readTime(text: string) {
  const words = (text || "").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

interface Props {
  article: AwarenessArticle;
  onOpen: (a: AwarenessArticle) => void;
}

export default function FeaturedArticleCard({ article, onOpen }: Props) {
  const [saved, setSaved] = useState(false);
  const style = CATEGORY_STYLE[article.category ?? ""] ?? CATEGORY_STYLE.default;
  const mins = readTime((article.description ?? "") + (article.excerpt ?? ""));

  return (
    <div
      onClick={() => onOpen(article)}
      className="group relative rounded-3xl overflow-hidden shadow-lg cursor-pointer
                 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 bg-white border border-gray-100"
    >
      {/* Gradient visual area */}
      <div className={`relative h-48 bg-gradient-to-br ${style.gradient} flex items-center justify-center overflow-hidden`}>
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
          <circle cx="350" cy="30"  r="120" fill="white" />
          <circle cx="50"  cy="170" r="90"  fill="white" />
        </svg>
        <span className="text-8xl relative z-10 drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
          {style.emoji}
        </span>

        {/* Featured badge */}
        <span className="absolute top-3 left-3 bg-white/20 backdrop-blur-sm text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-white/30">
          ⭐ Featured
        </span>

        {/* Category */}
        <span className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full ${style.badge}`}>
          {article.category}
        </span>

        {/* Save */}
        <button
          onClick={e => { e.stopPropagation(); setSaved(s => !s); }}
          className="absolute bottom-3 right-3 w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-90 shadow-sm"
        >
          <span>{saved ? "❤️" : "🤍"}</span>
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-extrabold text-gray-800 text-base leading-tight line-clamp-2 mb-2 group-hover:text-green-700 transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3 leading-relaxed">
          {article.excerpt || article.description}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{article.source}</span>
          <div className="flex items-center gap-2">
            <span>⏱ {mins} min read</span>
            <span>{article.publishedAt ? new Date(article.publishedAt).toLocaleDateString("en-NG", { month:"short", day:"numeric" }) : ""}</span>
          </div>
        </div>
        <button className="mt-3 w-full py-2 text-xs font-bold text-green-700 border border-green-300 rounded-xl hover:bg-green-50 hover:border-green-500 transition-all">
          Read Article →
        </button>
      </div>
    </div>
  );
}
