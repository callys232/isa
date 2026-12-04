"use client";

import { useEffect } from "react";
import { AwarenessArticle } from "@/src/types/awareness";

const CATEGORY_STYLE: Record<string, { gradient: string; emoji: string }> = {
  "Pest & Disease":      { gradient:"from-red-500 to-orange-400",    emoji:"🐛" },
  "Farm Business":       { gradient:"from-indigo-600 to-violet-500",  emoji:"💼" },
  "Market Intelligence": { gradient:"from-emerald-600 to-teal-500",   emoji:"📈" },
  "Technology":          { gradient:"from-blue-600 to-cyan-500",      emoji:"🤖" },
  "AgTech":              { gradient:"from-purple-600 to-pink-500",    emoji:"🛸" },
  "Research":            { gradient:"from-amber-500 to-yellow-400",   emoji:"🔬" },
  "Post-Harvest":        { gradient:"from-green-600 to-emerald-500",  emoji:"❄️" },
  "default":             { gradient:"from-green-700 to-emerald-600",  emoji:"🌾" },
};

function readTime(text: string) {
  return Math.max(1, Math.round((text || "").split(/\s+/).length / 200));
}

interface Props {
  article: AwarenessArticle;
  onClose: () => void;
}

export default function ArticleModal({ article, onClose }: Props) {
  const style = CATEGORY_STYLE[article.category ?? ""] ?? CATEGORY_STYLE.default;
  const mins = readTime((article.description ?? "") + (article.excerpt ?? ""));

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      style={{ background:"rgba(0,0,0,0.7)", backdropFilter:"blur(8px)" }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-2xl max-h-[92vh] bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        style={{ animation:"slideUp 0.35s cubic-bezier(0.16,1,0.3,1)" }}
      >
        {/* Header gradient */}
        <div className={`relative h-44 bg-gradient-to-br ${style.gradient} flex items-center justify-center shrink-0 overflow-hidden`}>
          <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 600 176" preserveAspectRatio="xMidYMid slice">
            <circle cx="520" cy="40"  r="140" fill="white" />
            <circle cx="80"  cy="150" r="100" fill="white" />
          </svg>
          <span className="text-8xl drop-shadow-2xl relative z-10">{style.emoji}</span>

          {/* Category pill */}
          <span className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/30">
            {article.category}
          </span>

          {/* Close */}
          <button onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-90">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-2 mb-4 text-xs text-gray-400">
            {article.source && <span className="font-semibold text-gray-600">{article.source}</span>}
            {article.author && <><span>·</span><span>{article.author}</span></>}
            {article.publishedAt && (
              <><span>·</span><span>{new Date(article.publishedAt).toLocaleDateString("en-NG", { weekday:"long", year:"numeric", month:"long", day:"numeric" })}</span></>
            )}
            <span>·</span>
            <span>⏱ {mins} min read</span>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-extrabold text-gray-800 leading-tight mb-4">{article.title}</h2>

          {/* Excerpt / lead */}
          {article.excerpt && (
            <p className="text-base text-gray-600 font-medium leading-relaxed mb-4 border-l-4 border-green-400 pl-4 italic">
              {article.excerpt}
            </p>
          )}

          {/* Full description / body */}
          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed space-y-3">
            {(article.description || "").split(". ").filter(Boolean).map((sentence, i) => (
              <p key={i}>{sentence.trim()}{sentence.endsWith(".") ? "" : "."}</p>
            ))}
          </div>

          {/* Read full article CTA */}
          {article.url && article.url !== "#" && (
            <div className="mt-6 p-4 bg-green-50 rounded-2xl border border-green-200">
              <p className="text-sm text-green-700 font-semibold mb-3">
                📰 This is a summary. Read the full article on {article.source}:
              </p>
              <a href={article.url} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-xl font-bold text-sm
                           hover:bg-green-700 hover:shadow-md hover:-translate-y-0.5 transition-all shadow-sm active:scale-95">
                Read Full Article →
              </a>
            </div>
          )}

          {/* Tags */}
          {article.category && (
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full">#{article.category?.toLowerCase().replace(/\s/g,"-")}</span>
              <span className="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full">#farming</span>
              <span className="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full">#africa-agriculture</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50 shrink-0">
          <div className="text-xs text-gray-400">Share this article</div>
          <div className="flex gap-2">
            {[
              { label:"WhatsApp", color:"bg-green-500", href:`https://wa.me/?text=${encodeURIComponent(article.title + " " + (article.url ?? ""))}` },
              { label:"Twitter/X", color:"bg-gray-900", href:`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(article.url ?? "")}` },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className={`px-3 py-1.5 ${s.color} text-white rounded-lg text-xs font-bold hover:opacity-90 transition-all active:scale-95`}>
                {s.label}
              </a>
            ))}
            <button onClick={onClose}
              className="px-3 py-1.5 border border-gray-200 text-gray-600 rounded-lg text-xs font-bold hover:bg-gray-100 transition-all">
              Close
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes slideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}
