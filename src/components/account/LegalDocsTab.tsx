"use client";

import { useState } from "react";

interface Doc {
  id: string;
  name: string;
  type: string;
  emoji: string;
  status: "verified" | "pending" | "missing" | "expired";
  uploaded?: string;
  expires?: string;
  size?: string;
}

const DOCS: Doc[] = [
  { id:"d1", name:"National ID (NIN)", type:"Identity", emoji:"🪪", status:"verified", uploaded:"2026-03-10", size:"1.2MB" },
  { id:"d2", name:"CAC Certificate",   type:"Business", emoji:"📜", status:"pending",  uploaded:"2026-05-15", size:"2.4MB" },
  { id:"d3", name:"Farm Registration", type:"Farm",     emoji:"🌾", status:"missing" },
  { id:"d4", name:"Tax Clearance Certificate", type:"Tax", emoji:"📋", status:"missing" },
  { id:"d5", name:"Cooperative Membership Card", type:"Cooperative", emoji:"🤝", status:"expired", uploaded:"2024-01-20", expires:"2025-01-20" },
  { id:"d6", name:"Insurance Policy",  type:"Insurance",emoji:"🛡️", status:"missing" },
];

const STATUS_STYLE: Record<string, { badge: string; icon: string }> = {
  verified: { badge:"bg-green-100 text-green-700",  icon:"✓" },
  pending:  { badge:"bg-amber-100 text-amber-700",  icon:"⏳" },
  missing:  { badge:"bg-gray-100 text-gray-500",    icon:"○" },
  expired:  { badge:"bg-red-100 text-red-600",      icon:"✕" },
};

const LEGAL_TIPS = [
  "Verified accounts get a blue ✓ badge across the platform",
  "CAC registration unlocks business invoice templates and bulk marketplace listings",
  "Farm registration qualifies you for government subsidy programs via ISA",
  "All documents are AES-256 encrypted. ISA never shares them with third parties",
];

export default function LegalDocsTab() {
  const [uploading, setUploading] = useState<string | null>(null);
  const [uploaded, setUploaded]   = useState<string[]>([]);

  const handleUpload = (id: string) => {
    setUploading(id);
    setTimeout(() => {
      setUploaded(prev => [...prev, id]);
      setUploading(null);
    }, 1500);
  };

  const verified = DOCS.filter(d => d.status === "verified" || uploaded.includes(d.id)).length;
  const total    = DOCS.length;
  const pct      = Math.round((verified / total) * 100);

  return (
    <div className="space-y-5">
      {/* Verification score */}
      <div className="bg-gradient-to-br from-green-700 to-emerald-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-green-200 text-xs font-semibold uppercase tracking-wide mb-1">Profile Verification</p>
            <h3 className="text-3xl font-extrabold">{pct}% Complete</h3>
            <p className="text-green-200 text-sm mt-1">
              {verified}/{total} documents verified
            </p>
          </div>
          <div className="w-20 h-20 relative shrink-0">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="white" strokeOpacity="0.2" strokeWidth="3" />
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="white" strokeWidth="3"
                strokeDasharray={`${pct} ${100 - pct}`} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-xl font-extrabold">
              {pct < 100 ? "🔐" : "✅"}
            </div>
          </div>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div className="bg-white rounded-full h-2 transition-all duration-700" style={{ width:`${pct}%` }} />
        </div>
      </div>

      {/* Document list */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-extrabold text-gray-800">Required Documents</h3>
          <p className="text-xs text-gray-400 mt-0.5">Upload and verify your business and farm credentials</p>
        </div>
        <div className="divide-y divide-gray-50">
          {DOCS.map(doc => {
            const isUploaded = uploaded.includes(doc.id);
            const status     = isUploaded ? "verified" : doc.status;
            const s          = STATUS_STYLE[status];

            return (
              <div key={doc.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors group">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl border border-gray-200 flex items-center justify-center text-2xl shrink-0 group-hover:border-green-200 transition-colors">
                  {doc.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-800 text-sm">{doc.name}</div>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{doc.type}</span>
                    {doc.uploaded && (
                      <span className="text-[10px] text-gray-400">Uploaded {doc.uploaded}</span>
                    )}
                    {doc.size && (
                      <span className="text-[10px] text-gray-400">{doc.size}</span>
                    )}
                    {doc.expires && (
                      <span className="text-[10px] text-red-500">Expired {doc.expires}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${s.badge}`}>
                    {s.icon} {isUploaded ? "verified" : status}
                  </span>
                  {(status === "missing" || status === "expired") && !isUploaded && (
                    <button
                      onClick={() => handleUpload(doc.id)}
                      disabled={uploading === doc.id}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all hover:-translate-y-0.5 active:scale-95
                        ${uploading === doc.id
                          ? "bg-gray-200 text-gray-400 cursor-wait"
                          : "bg-green-600 text-white hover:bg-green-700 shadow-sm"}`}
                    >
                      {uploading === doc.id ? (
                        <span className="flex items-center gap-1">
                          <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Uploading…
                        </span>
                      ) : status === "expired" ? "Re-upload" : "Upload"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
        <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
          💡 Why Verify Your Account?
        </h4>
        <ul className="space-y-2">
          {LEGAL_TIPS.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-blue-700">
              <span className="text-blue-400 shrink-0 mt-0.5 font-bold">→</span>{tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
