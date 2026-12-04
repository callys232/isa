"use client";

import { useState } from "react";
import { AwarenessArticle } from "@/src/types/awareness";

const CATEGORY_STYLE: Record<string, { emoji: string; color: string; bg: string }> = {
  "Pest & Disease":      { emoji:"🐛", color:"text-red-700",     bg:"bg-red-50"     },
  "Farm Business":       { emoji:"💼", color:"text-indigo-700",  bg:"bg-indigo-50"  },
  "Market Intelligence": { emoji:"📈", color:"text-emerald-700", bg:"bg-emerald-50" },
  "Technology":          { emoji:"🤖", color:"text-blue-700",    bg:"bg-blue-50"    },
  "AgTech":              { emoji:"🛸", color:"text-purple-700",  bg:"bg-purple-50"  },
  "Research":            { emoji:"🔬", color:"text-amber-700",   bg:"bg-amber-50"   },
  "Post-Harvest":        { emoji:"❄️", color:"text-teal-700",    bg:"bg-teal-50"    },
  "default":             { emoji:"🌾", color:"text-green-700",   bg:"bg-green-50"   },
};

function readTime(text: string) {
  return Math.max(1, Math.round((text || "").split(/\s+/).length / 200));
}

interface Props {
  article: AwarenessArticle;
  onSave?: (a: AwarenessArticle) => void;
  saved?: boolean;
  onOpen?: (a: AwarenessArticle) => void;
}

export default function MainArticleCard({ article, onSave, saved, onOpen }: Props) {
  const [localSaved, setLocalSaved] = useState(saved ?? false);
  const style = CATEGORY_STYLE[article.category ?? ""] ?? CATEGORY_STYLE.default;
  const mins = readTime((article.description ?? "") + (article.excerpt ?? ""));

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLocalSaved(s => !s);
    if (!localSaved) onSave?.(article);
  };

  return (
    <article
      onClick={() => onOpen?.(article)}
      className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden cursor-pointer
                 hover:shadow-xl hover:border-green-200 hover:-translate-y-1 transition-all duration-300 flex gap-0 flex-col sm:flex-row"
    >
      {/* Left colour strip + emoji */}
      <div className={`shrink-0 w-full sm:w-24 h-24 sm:h-auto ${style.bg} flex items-center justify-center text-4xl
                       group-hover:scale-105 transition-transform duration-300`}>
        {style.emoji}
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
        <div>
          {/* Category + read time */}
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${style.bg} ${style.color}`}>
              {style.emoji} {article.category}
            </span>
            <span className="text-[10px] text-gray-400">⏱ {mins} min read</span>
            {article.publishedAt && (
              <span className="text-[10px] text-gray-400">
                {new Date(article.publishedAt).toLocaleDateString("en-NG", { month:"short", day:"numeric" })}
              </span>
            )}
          </div>

          <h3 className="font-bold text-gray-800 text-sm leading-snug line-clamp-2 mb-1.5 group-hover:text-green-700 transition-colors">
            {article.title}
          </h3>
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {article.excerpt || article.description}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-gray-400 font-medium">{article.source}</span>
            {article.author && <span className="text-[10px] text-gray-300">· {article.author}</span>}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              className={`text-[10px] px-2.5 py-1 rounded-lg border transition-all hover:scale-105 active:scale-90
                ${localSaved ? "bg-green-50 border-green-300 text-green-600" : "border-gray-200 text-gray-500 hover:border-green-300"}`}
            >
              {localSaved ? "❤️ Saved" : "🤍 Save"}
            </button>
            <span className="text-[10px] font-semibold text-green-700 group-hover:underline">Read →</span>
          </div>
        </div>
      </div>
    </article>
  );
}
