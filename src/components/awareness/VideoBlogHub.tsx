"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  mockVideos, mockLiveSessions, CHANNEL_STATS,
  AwarenessVideo, VideoCategory, VideoPlatform,
} from "@/src/mocks/mockAwareness";

// ── Category config ───────────────────────────────────────────────
const CATEGORIES: { id: VideoCategory | "All"; emoji: string }[] = [
  { id:"All",                   emoji:"▶️" },
  { id:"Crop Guides",           emoji:"🌱" },
  { id:"Pest & Disease",        emoji:"🐛" },
  { id:"Market Intelligence",   emoji:"📈" },
  { id:"Equipment & Tech",      emoji:"🚜" },
  { id:"Success Stories",       emoji:"⭐" },
  { id:"Comedy & Entertainment",emoji:"😂" },
  { id:"AgTech & Innovation",   emoji:"🤖" },
  { id:"Live Q&A",              emoji:"🎙" },
  { id:"Farm Business",         emoji:"💼" },
  { id:"News",                  emoji:"📺" },
];

const PLATFORM_COLORS: Record<VideoPlatform, string> = {
  YouTube: "bg-red-600",
  TikTok:  "bg-black",
  Facebook:"bg-blue-600",
};

// ── Video Card ────────────────────────────────────────────────────
function VideoCard({ video, onOpen }: { video: AwarenessVideo; onOpen: (v: AwarenessVideo) => void }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden
                    hover:shadow-xl hover:shadow-green-500/10 hover:border-green-200 hover:-translate-y-1.5
                    transition-all duration-300 cursor-pointer">

      {/* Thumbnail */}
      <div className="relative h-40 bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center overflow-hidden"
           onClick={() => onOpen(video)}>
        <span className="text-6xl drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
          {video.thumbnail}
        </span>

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200
                        flex items-center justify-center">
          <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
            <div className="w-0 h-0 border-t-[10px] border-b-[10px] border-l-[18px] border-transparent border-l-red-600 ml-1" />
          </div>
        </div>

        {/* Duration */}
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
          {video.duration}
        </div>

        {/* Platform badge */}
        <div className={`absolute top-2 left-2 ${PLATFORM_COLORS[video.platform]} text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full`}>
          {video.platform}
        </div>

        {/* Sponsored */}
        {video.sponsored && (
          <div className="absolute top-2 right-2 bg-amber-400 text-amber-900 text-[9px] font-extrabold px-2 py-0.5 rounded-full">
            Sponsored
          </div>
        )}

        {/* Category pill */}
        <div className="absolute bottom-2 left-2 bg-white/15 backdrop-blur-sm text-white text-[9px] font-semibold px-2 py-0.5 rounded-full border border-white/20">
          {CATEGORIES.find(c => c.id === video.category)?.emoji} {video.category}
        </div>
      </div>

      {/* Body */}
      <div className="p-3.5">
        <h3 className="font-bold text-gray-800 text-sm leading-snug line-clamp-2 mb-2 group-hover:text-green-700 transition-colors"
            onClick={() => onOpen(video)}>
          {video.title}
        </h3>

        {/* Stats row */}
        <div className="flex items-center justify-between text-[11px] text-gray-400 mb-3">
          <span>👁 {video.views}</span>
          <span>❤️ {video.likes}</span>
          <span>{video.daysAgo}d ago</span>
        </div>

        {/* Affiliate links */}
        {video.affiliateProducts && video.affiliateProducts.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {video.affiliateProducts.map(p => (
              <Link key={p.href} href={p.href}
                className="text-[10px] bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full font-semibold
                           hover:bg-green-100 transition-colors">
                🔗 {p.name}
              </Link>
            ))}
          </div>
        )}

        {/* Primary CTA — opens embedded player (view is tracked automatically) */}
        <button
          onClick={e => { e.stopPropagation(); onOpen(video); }}
          className="flex items-center justify-center gap-2 w-full py-2 bg-red-600 text-white rounded-xl text-xs font-extrabold
                     hover:bg-red-700 hover:shadow-md hover:-translate-y-0.5 transition-all active:scale-95">
          <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
            <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>
          </svg>
          ▶ Watch
        </button>

        {/* Secondary actions */}
        <div className="flex gap-2 mt-2">
          <button onClick={() => setLiked(l => !l)}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all border
              ${liked ? "bg-red-50 text-red-600 border-red-200" : "bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-300"}`}>
            {liked ? "❤️ Liked" : "🤍 Like"}
          </button>
          <button onClick={() => onOpen(video)}
            className="flex-1 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 text-gray-600 border border-gray-200 hover:border-green-300 hover:text-green-700 transition-all">
            ▶ Preview
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Featured video card (hero size) ──────────────────────────────
function FeaturedCard({ video, onOpen }: { video: AwarenessVideo; onOpen: (v: AwarenessVideo) => void }) {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl overflow-hidden shadow-2xl
                    hover:shadow-green-500/20 transition-all duration-300 group cursor-pointer"
         onClick={() => onOpen(video)}>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[120px] opacity-20">{video.thumbnail}</span>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-end min-h-[280px]">
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-red-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full">YouTube</span>
          <span className="bg-white/20 text-white text-[10px] font-semibold px-2 py-1 rounded-full">
            {CATEGORIES.find(c => c.id === video.category)?.emoji} {video.category}
          </span>
          {video.featured && (
            <span className="bg-amber-400 text-amber-900 text-[10px] font-extrabold px-2 py-1 rounded-full">⭐ Featured</span>
          )}
        </div>

        <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2 leading-tight">{video.title}</h2>
        <p className="text-gray-300 text-sm line-clamp-2 mb-4">{video.description}</p>

        <div className="flex items-center gap-4 text-sm text-gray-400 mb-5">
          <span>👁 {video.views} views</span>
          <span>❤️ {video.likes}</span>
          <span>⏱ {video.duration}</span>
        </div>

        <div className="flex gap-3">
          <button onClick={() => onOpen(video)}
             className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-extrabold text-sm
                        hover:bg-red-700 hover:shadow-lg hover:-translate-y-0.5 transition-all shadow-md active:scale-95">
            <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
              <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>
            </svg>
            ▶ Watch Now
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Video preview modal ───────────────────────────────────────────
function VideoModal({ video, onClose }: { video: AwarenessVideo; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ background:"rgba(0,0,0,0.85)", backdropFilter:"blur(8px)" }}
         onClick={onClose}>
      <div className="w-full max-w-2xl bg-gray-900 rounded-3xl overflow-hidden shadow-2xl"
           onClick={e => e.stopPropagation()}
           style={{ animation:"modalPop 0.3s cubic-bezier(0.16,1,0.3,1)" }}>

        {/* Embedded player or thumbnail */}
        <div className="relative bg-black" style={{ paddingTop:"56.25%" }}>
          {video.youtubeId ? (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
              <span className="text-8xl">{video.thumbnail}</span>
            </div>
          )}
          <button onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 bg-black/60 hover:bg-black rounded-full flex items-center justify-center text-white transition-all z-10">
            ✕
          </button>
        </div>

        {/* Info */}
        <div className="p-5">
          <h3 className="font-extrabold text-white text-lg mb-2">{video.title}</h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-3">{video.description}</p>

          <div className="flex items-center gap-3 text-xs text-gray-500 mb-4 flex-wrap">
            <span>👁 {video.views}</span>
            <span>❤️ {video.likes}</span>
            <span>💬 {video.comments}</span>
            <span>⏱ {video.duration}</span>
            {video.sponsored && <span className="bg-amber-400/20 text-amber-400 px-2 py-0.5 rounded-full">Sponsored by {video.sponsoredBy}</span>}
          </div>

          {/* Affiliate links in modal */}
          {video.affiliateProducts && video.affiliateProducts.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              <p className="text-xs text-gray-500 w-full">Products mentioned in this video:</p>
              {video.affiliateProducts.map(p => (
                <Link key={p.href} href={p.href} onClick={onClose}
                  className="text-xs bg-green-900/40 text-green-400 border border-green-800 px-3 py-1.5 rounded-lg font-semibold hover:bg-green-900/60 transition-colors">
                  🔗 {p.name}
                </Link>
              ))}
            </div>
          )}

          <div className="flex gap-3">
            <a href={video.youtubeUrl} target="_blank" rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-600 text-white rounded-xl font-extrabold text-sm
                         hover:bg-red-700 transition-all shadow-md hover:-translate-y-0.5 active:scale-95">
              <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>
              </svg>
              Open Full Video
            </a>
            <button onClick={onClose}
              className="px-4 py-3 bg-gray-800 text-gray-400 rounded-xl font-bold text-sm hover:bg-gray-700 transition-all">
              Close
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes modalPop{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}

// ── Live sessions strip ───────────────────────────────────────────
function LiveSessionsStrip() {
  const [reminded, setReminded] = useState<string[]>([]);

  return (
    <div className="bg-gradient-to-r from-red-600 to-rose-600 rounded-3xl p-6 mb-8 text-white">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
        <h3 className="font-extrabold text-lg">Upcoming Live Sessions</h3>
        <a href={CHANNEL_STATS.youtubeUrl} target="_blank" rel="noopener noreferrer"
          className="ml-auto text-xs bg-white/20 text-white px-3 py-1.5 rounded-full border border-white/30 hover:bg-white/30 transition-all font-bold">
          Subscribe to get notified →
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {mockLiveSessions.map(session => (
          <div key={session.id} className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all">
            <div className="text-3xl mb-2">{session.emoji}</div>
            <h4 className="font-extrabold text-sm mb-1 line-clamp-2">{session.title}</h4>
            <p className="text-red-200 text-xs mb-1">{session.expert} · {session.expertTitle}</p>
            <p className="text-red-100 text-[10px] mb-3">📅 {session.date} · {session.time}</p>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-red-200">👥 {session.registrations.toLocaleString()} registered</span>
              <button
                onClick={() => setReminded(r => r.includes(session.id) ? r.filter(x => x !== session.id) : [...r, session.id])}
                className={`text-[10px] font-extrabold px-2.5 py-1.5 rounded-lg transition-all active:scale-95
                  ${reminded.includes(session.id) ? "bg-white text-red-600" : "bg-white/25 text-white hover:bg-white/35 border border-white/30"}`}>
                {reminded.includes(session.id) ? "✓ Reminded" : "🔔 Remind Me"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Creator submission form ───────────────────────────────────────
function CreatorSubmit() {
  const [form, setForm] = useState({ name:"", phone:"", videoUrl:"", category:"Crop Guides", description:"", platform:"YouTube" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const up = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const inp = "w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 transition-all";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setSubmitted(true); setLoading(false); }, 1200);
  };

  return (
    <div className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-700 rounded-3xl p-6 sm:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <div className="text-4xl mb-3">🎬</div>
          <h3 className="text-2xl font-extrabold text-white mb-2">Submit Your Farming Video</h3>
          <p className="text-green-200 text-sm">
            Got a great farming tip, success story, or comedy skit? Submit it to <strong className="text-white">ISA FarmTV</strong>.
            Selected videos are uploaded to our YouTube channel and you earn a share of the ad revenue.
          </p>
          <div className="flex justify-center gap-4 mt-3 text-xs text-green-300">
            {["💰 Revenue share", "✅ Free promotion", "📢 84K+ audience", "🌍 Africa-wide reach"].map(b => (
              <span key={b}>{b}</span>
            ))}
          </div>
        </div>

        {submitted ? (
          <div className="bg-white/10 rounded-2xl p-8 text-center">
            <div className="text-5xl mb-3">🎉</div>
            <h4 className="text-xl font-extrabold text-white mb-2">Video Submitted!</h4>
            <p className="text-green-200 text-sm">Our team reviews submissions within 48 hours. We'll reach you on WhatsApp if your video is selected.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { k:"name",  label:"Your Full Name",       ph:"Emeka Nwosu" },
              { k:"phone", label:"WhatsApp Number",      ph:"+234 800 000 0000" },
            ].map(({ k, label, ph }) => (
              <div key={k}>
                <label className="block text-xs font-semibold text-green-300 mb-1">{label}</label>
                <input placeholder={ph} value={form[k as keyof typeof form]}
                  onChange={e => up(k, e.target.value)} className={inp} required />
              </div>
            ))}

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-green-300 mb-1">Video Link (YouTube, TikTok, Google Drive)</label>
              <input type="url" placeholder="https://youtube.com/watch?v=..." value={form.videoUrl}
                onChange={e => up("videoUrl", e.target.value)} className={inp} required />
            </div>

            <div>
              <label className="block text-xs font-semibold text-green-300 mb-1">Category</label>
              <select value={form.category} onChange={e => up("category", e.target.value)}
                className={`${inp} bg-green-800/50`}>
                {CATEGORIES.filter(c => c.id !== "All").map(c => (
                  <option key={c.id} value={c.id}>{c.emoji} {c.id}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-green-300 mb-1">Original Platform</label>
              <select value={form.platform} onChange={e => up("platform", e.target.value)}
                className={`${inp} bg-green-800/50`}>
                {["YouTube","TikTok","Facebook","Recorded (not posted)"].map(p => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-green-300 mb-1">Brief Description</label>
              <textarea rows={3} placeholder="What is your video about? What will viewers learn or enjoy?"
                value={form.description} onChange={e => up("description", e.target.value)}
                className={`${inp} resize-none`} required />
            </div>

            <div className="sm:col-span-2">
              <button type="submit" disabled={loading}
                className={`w-full py-4 rounded-xl font-extrabold text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95
                  ${loading ? "bg-white/20 text-white cursor-wait" : "bg-white text-green-700 hover:bg-green-50"}`}>
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-green-700 border-t-transparent rounded-full animate-spin" />
                    Submitting…
                  </span>
                ) : "🎬 Submit My Video →"}
              </button>
              <p className="text-center text-[11px] text-green-400 mt-2">
                By submitting you agree to ISA FarmTV's content usage terms. Revenue sharing details sent on selection.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

// ── Newsletter / notification capture ─────────────────────────────
function NotificationCapture() {
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <div className="bg-gray-900 rounded-3xl p-6 sm:p-8 text-center">
      <div className="text-3xl mb-3">🔔</div>
      <h3 className="text-xl font-extrabold text-white mb-2">Never Miss a Video</h3>
      <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
        Get notified when ISA FarmTV uploads new videos — on WhatsApp or email. No spam, ever.
      </p>
      {done ? (
        <div className="bg-green-900/40 border border-green-700 rounded-2xl px-6 py-4 text-center">
          <p className="text-green-400 font-bold">✅ You're subscribed! Check WhatsApp for confirmation.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <input type="tel" value={whatsapp} onChange={e => setWhatsapp(e.target.value)}
            placeholder="WhatsApp number"
            className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-green-500 transition-all" required />
          <button type="submit"
            className="px-6 py-3 bg-green-600 text-white rounded-xl font-extrabold text-sm hover:bg-green-700 transition-all shadow-md hover:-translate-y-0.5 active:scale-95 shrink-0">
            🔔 Notify Me
          </button>
        </form>
      )}
      <p className="text-gray-600 text-xs mt-3">
        Or <a href={CHANNEL_STATS.youtubeUrl} target="_blank" rel="noopener noreferrer"
              className="text-red-400 hover:underline font-semibold">subscribe on YouTube</a> directly
      </p>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────
export default function VideoBlogHub() {
  const [category, setCategory] = useState<VideoCategory | "All">("All");
  const [platform, setPlatform] = useState<VideoPlatform | "All">("All");
  const [search, setSearch]     = useState("");
  const [sort, setSort]         = useState<"latest" | "popular" | "trending">("popular");
  const [visible, setVisible]   = useState(8);
  const [selectedVideo, setSelectedVideo] = useState<AwarenessVideo | null>(null);

  const featured = mockVideos.find(v => v.featured) ?? mockVideos[0];

  const filtered = useMemo(() => {
    let list = mockVideos.filter(v => !v.featured);
    if (category !== "All") list = list.filter(v => v.category === category);
    if (platform !== "All") list = list.filter(v => v.platform === platform);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(v =>
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    if (sort === "popular")  list.sort((a,b) => parseFloat(b.views) - parseFloat(a.views));
    if (sort === "latest")   list.sort((a,b) => a.daysAgo - b.daysAgo);
    if (sort === "trending") list.sort((a,b) => parseInt(b.likes) - parseInt(a.likes));
    return list;
  }, [category, platform, search, sort]);

  const totalViews = mockVideos.reduce((s, v) => s + parseFloat(v.views.replace("K","000").replace("M","000000")), 0);

  return (
    <div>
      {/* ── Channel header ── */}
      <div className="bg-gradient-to-br from-gray-950 to-gray-900 rounded-3xl p-6 sm:p-8 mb-8 text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6">
          {/* Channel avatar */}
          <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-red-500 rounded-2xl flex items-center justify-center text-4xl shadow-lg shrink-0">
            🌾
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h2 className="text-2xl font-extrabold">{CHANNEL_STATS.name}</h2>
              <span className="text-gray-400 text-sm">{CHANNEL_STATS.handle}</span>
              <span className="bg-red-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full">YouTube</span>
            </div>
            <p className="text-gray-400 text-sm mb-3 line-clamp-2">{CHANNEL_STATS.description}</p>
            <div className="flex flex-wrap gap-4 text-sm">
              {[
                ["👥", CHANNEL_STATS.subscribers, "Subscribers"],
                ["👁",  CHANNEL_STATS.totalViews,  "Total Views"],
                ["🎬", `${CHANNEL_STATS.totalVideos}+`, "Videos"],
                ["📅", `Since ${CHANNEL_STATS.joinedYear}`, ""],
              ].map(([icon, val, label]) => (
                <div key={label as string} className="text-center">
                  <div className="font-extrabold text-white">{icon} {val}</div>
                  {label && <div className="text-[10px] text-gray-500">{label}</div>}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2 shrink-0">
            <a href={CHANNEL_STATS.youtubeUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 bg-red-600 text-white rounded-xl font-extrabold text-sm
                         hover:bg-red-700 hover:shadow-lg hover:-translate-y-0.5 transition-all shadow-md active:scale-95">
              <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>
              </svg>
              Subscribe on YouTube
            </a>
            <div className="flex gap-2">
              {[
                { href: CHANNEL_STATS.tiktokUrl,   label:"TikTok",   emoji:"📱" },
                { href: CHANNEL_STATS.facebookUrl,  label:"Facebook", emoji:"👥" },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-white/10 text-white rounded-xl text-xs font-bold border border-white/15
                             hover:bg-white/20 transition-all active:scale-95">
                  {s.emoji} {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Revenue transparency note */}
        <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 flex items-start gap-3">
          <span className="text-xl shrink-0">💡</span>
          <p className="text-gray-400 text-xs leading-relaxed">
            <strong className="text-white">Free for farmers, always.</strong> ISA FarmTV earns through content partnerships and brand collaborations to fund platform development, free AI tools, and farmer education. Every view helps us grow.
          </p>
        </div>
      </div>

      {/* ── Upcoming live sessions ── */}
      <LiveSessionsStrip />

      {/* ── Featured video ── */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-extrabold text-gray-800">⭐ Featured This Week</h3>
          <span className="text-xs text-gray-400">Latest upload: {CHANNEL_STATS.latestUpload}</span>
        </div>
        <FeaturedCard video={featured} onOpen={setSelectedVideo} />
      </div>

      {/* ── Filters ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6">
        {/* Category pills */}
        <div className="flex gap-2 flex-wrap mb-3">
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setCategory(c.id as VideoCategory | "All")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:-translate-y-0.5 active:scale-95
                ${category === c.id
                  ? "bg-green-600 text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
              {c.emoji} {c.id}
            </button>
          ))}
        </div>

        {/* Search + platform + sort row */}
        <div className="flex flex-wrap gap-3 items-center">
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search videos…"
            className="flex-1 min-w-[180px] px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors" />

          <select value={platform} onChange={e => setPlatform(e.target.value as VideoPlatform | "All")}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white cursor-pointer">
            <option value="All">All Platforms</option>
            <option value="YouTube">YouTube</option>
            <option value="TikTok">TikTok</option>
            <option value="Facebook">Facebook</option>
          </select>

          <select value={sort} onChange={e => setSort(e.target.value as typeof sort)}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white cursor-pointer">
            <option value="popular">Most Viewed</option>
            <option value="latest">Latest First</option>
            <option value="trending">Trending (Most Liked)</option>
          </select>

          <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1.5 rounded-full shrink-0">
            {filtered.length} videos
          </span>
        </div>
      </div>

      {/* ── Video grid ── */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-3">🎬</div>
          <p className="text-gray-500 font-semibold">No videos match your filter</p>
          <button onClick={() => { setCategory("All"); setPlatform("All"); setSearch(""); }}
            className="mt-3 text-sm text-green-600 font-semibold hover:underline">Clear filters</button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-6">
            {filtered.slice(0, visible).map(v => (
              <VideoCard key={v.id} video={v} onOpen={setSelectedVideo} />
            ))}
          </div>

          {visible < filtered.length && (
            <div className="text-center mb-8">
              <button onClick={() => setVisible(n => n + 8)}
                className="px-8 py-3 bg-white border-2 border-green-300 text-green-700 rounded-xl font-bold text-sm
                           hover:bg-green-50 hover:border-green-500 hover:-translate-y-0.5 transition-all shadow-sm">
                Load more videos ({filtered.length - visible} remaining)
              </button>
            </div>
          )}
        </>
      )}

      {/* ── Notification capture ── */}
      <div className="mb-8">
        <NotificationCapture />
      </div>

      {/* ── Creator submission ── */}
      <div className="mb-2">
        <CreatorSubmit />
      </div>

      {/* Modal */}
      {selectedVideo && (
        <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
      )}
    </div>
  );
}
