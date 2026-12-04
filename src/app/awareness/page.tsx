import AwarenessBlog from "../../components/awareness/awareness";
import VideoBlogHub from "../../components/awareness/VideoBlogHub";
import AnimatedBackground from "../../components/AnimatedBackground";

export default function AwarenessPage() {
    return (
        <div className="min-h-screen bg-white">

            {/* ── Hero ── */}
            <div className="relative bg-gradient-to-br from-green-800 via-emerald-700 to-teal-800 overflow-hidden py-16 px-6">
                <AnimatedBackground variant="green" density="medium" />
                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 bg-white/15 text-white text-xs font-bold px-4 py-2 rounded-full border border-white/20 mb-6">
                        <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                        Videos · Articles · Live Sessions · Market News
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                        ISA Awareness Hub
                    </h1>
                    <p className="text-green-100 text-base max-w-2xl mx-auto mb-8 leading-relaxed">
                        Farming videos, market intelligence, pest guides, success stories, comedy, and live agro news —
                        everything a modern farmer needs to stay informed and ahead.
                    </p>

                    {/* Quick jump navigation */}
                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                        <a href="#videos"
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-white/15 text-white border border-white/25
                                       hover:bg-white/25 hover:-translate-y-0.5 transition-all">
                            ▶ Videos
                        </a>
                        <a href="#articles"
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-white/15 text-white border border-white/25
                                       hover:bg-white/25 hover:-translate-y-0.5 transition-all">
                            📰 Articles
                        </a>
                        <a href="#live-feed"
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-white/15 text-white border border-white/25
                                       hover:bg-white/25 hover:-translate-y-0.5 transition-all">
                            ⚡ Live Feed
                        </a>
                    </div>

                    {/* Social CTAs */}
                    <div className="flex flex-wrap justify-center gap-3">
                        <a href="https://youtube.com/@ISAFarmTV" target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-red-600 text-white hover:bg-red-700 hover:shadow-xl shadow-lg hover:-translate-y-0.5 transition-all">
                            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
                            Subscribe on YouTube
                        </a>
                        <a href="https://tiktok.com/@ISAFarmTV" target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-gray-900 text-white hover:bg-gray-800 hover:shadow-xl shadow-lg hover:-translate-y-0.5 transition-all">
                            ♪ Follow on TikTok
                        </a>
                        <a href="https://facebook.com/ISAFarmTV" target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-blue-600 text-white hover:bg-blue-700 hover:shadow-xl shadow-lg hover:-translate-y-0.5 transition-all">
                            f Follow on Facebook
                        </a>
                    </div>
                </div>
            </div>

            {/* ── Video section ── */}
            <div id="videos" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
                <VideoBlogHub />
            </div>

            {/* ── Divider: Video → Articles ── */}
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center gap-4">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-gray-300" />
                    <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-5 py-2 shadow-sm">
                        <span className="text-lg">📰</span>
                        <span className="text-sm font-bold text-gray-700">Articles & Research</span>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gray-300 to-gray-300" />
                </div>
            </div>

            {/* ── Articles section ── */}
            <div id="articles">
                <AwarenessBlog />
            </div>
        </div>
    );
}
