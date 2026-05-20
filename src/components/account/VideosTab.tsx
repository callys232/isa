"use client";

import { useState } from "react";
import { mockVideos as VIDEOS, Video } from "@/src/mocks/mockAccount";

type VideoStatus = Video["status"];

const STATUS_STYLE: Record<VideoStatus, string> = {
  published:  "bg-green-100 text-green-700",
  draft:      "bg-amber-100 text-amber-700",
  processing: "bg-blue-100 text-blue-700",
};

export default function VideosTab() {
  const [filter, setFilter] = useState<VideoStatus | "all">("all");

  const filtered = filter === "all" ? VIDEOS : VIDEOS.filter(v => v.status === filter);
  const published = VIDEOS.filter(v => v.status === "published");
  const totalViews = published.reduce((s, v) => s + v.views, 0);

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { emoji:"🎬", label:"Published Videos", value: published.length },
          { emoji:"📝", label:"Drafts",            value: VIDEOS.filter(v=>v.status==="draft").length },
          { emoji:"👁️", label:"Total Views",       value: totalViews.toLocaleString() },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center hover:shadow-md transition-all">
            <div className="text-2xl mb-1">{s.emoji}</div>
            <div className="font-extrabold text-gray-800 text-lg">{s.value}</div>
            <div className="text-xs text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-wrap gap-3">
          <h3 className="font-extrabold text-gray-800">My Videos & Drafts</h3>
          <div className="flex gap-2">
            {(["all","published","draft"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition-all
                  ${filter === f ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                {f === "all" ? "All" : f}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {filtered.map(v => (
            <div key={v.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors group">
              {/* Thumbnail */}
              <div className="w-20 h-14 bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl flex items-center justify-center text-3xl shrink-0 relative overflow-hidden shadow-sm">
                <span>{v.thumbnail}</span>
                {v.status === "published" && (
                  <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                    {v.duration}
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-800 text-sm truncate group-hover:text-green-700 transition-colors">{v.title}</div>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                  <span>{v.category}</span>
                  <span>·</span>
                  <span>{v.date}</span>
                  {v.status === "published" && (
                    <><span>·</span><span>👁️ {v.views.toLocaleString()}</span><span>❤️ {v.likes}</span></>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLE[v.status]}`}>
                  {v.status}
                </span>
                {v.status === "draft" && (
                  <button className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-bold hover:bg-green-700 transition-all">
                    Edit & Publish
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Upload CTA */}
        <div className="px-5 py-4 border-t border-gray-100 bg-gray-50">
          <button className="flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-800 transition-colors">
            <span className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-lg font-extrabold">+</span>
            Upload New Video
          </button>
        </div>
      </div>
    </div>
  );
}
