"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { InventoryItem } from "@/src/lib/inventoryStore";

function parseVoiceCommand(transcript: string): {
  product: string;
  quantity: number;
  unit: string;
  available: boolean;
} | null {
  const clean = transcript.trim();
  if (!clean) return null;
  const lower = clean.toLowerCase();
  const outOfStock = lower.includes("out of stock") || lower.includes("sold out") || lower.includes("finished");
  const numMatch = clean.match(/(\d+)/);
  const quantity = outOfStock ? 0 : numMatch ? Number(numMatch[1]) : 10;

  let unit = "units";
  if (lower.includes("bag")) unit = "bags";
  else if (lower.includes("kg") || lower.includes("kilo")) unit = "kg";
  else if (lower.includes("tuber")) unit = "tubers";
  else if (lower.includes("crate")) unit = "crates";
  else if (lower.includes("ton")) unit = "tons";

  const stripped = clean
    .replace(/^(add|update|set|mark|restock)\s+/i, "")
    .replace(/\b\d+\b/g, "")
    .replace(/\b(bags?|kg|kilos?|tubers?|crates?|tons?|of|to|in|out of stock|sold out|available)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  return {
    product: stripped || "Farm Produce",
    quantity,
    unit,
    available: !outOfStock && quantity > 0,
  };
}

export default function AgroVoiceInventory() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [command, setCommand] = useState("");
  const [listening, setListening] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [showApi, setShowApi] = useState(false);
  const [showManualAdd, setShowManualAdd] = useState(false);
  const [newItem, setNewItem] = useState({ product: "", quantity: "20", unit: "bags", priceNaira: "45000", location: "Kano" });

  const loadInventory = async () => {
    try {
      const res = await fetch("/api/inventory");
      const data = await res.json();
      if (data?.ok && Array.isArray(data.inventory)) setItems(data.inventory);
    } catch { /* noop */ }
  };

  useEffect(() => {
    void loadInventory();
  }, []);

  const submitCommand = async (rawText: string, source: "agrovoice" | "manual" = "agrovoice") => {
    const parsed = parseVoiceCommand(rawText);
    if (!parsed) return;
    const res = await fetch("/api/inventory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...parsed, source }),
    });
    const data = await res.json();
    if (data?.ok && data.item) {
      await loadInventory();
      setStatusMsg(`Updated "${data.item.product}" → ${data.item.quantity} ${data.item.unit} (${data.item.available ? "In Stock" : "Out of Stock"})`);
      setCommand("");
    }
  };

  const handleVoiceCapture = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setStatusMsg("Voice recognition not supported in this browser — type your AgroVoice command below.");
      return;
    }
    const rec = new SpeechRec();
    rec.lang = "en-NG";
    rec.interimResults = false;
    setListening(true);
    setStatusMsg("Listening… say e.g. 'Add 40 bags of White Maize'");
    rec.onresult = (e) => {
      const spoken = e.results?.[0]?.[0]?.transcript ?? "";
      setCommand(spoken);
      void submitCommand(spoken, "agrovoice");
    };
    rec.onerror = () => setStatusMsg("Could not capture audio — try typing your update.");
    rec.onend = () => setListening(false);
    rec.start();
  };

  const toggleAvailability = async (item: InventoryItem) => {
    await fetch("/api/inventory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: item.id,
        product: item.product,
        quantity: item.available ? 0 : Math.max(10, item.quantity),
        available: !item.available,
        source: "manual",
      }),
    });
    void loadInventory();
  };

  const updateQty = async (item: InventoryItem, nextQty: number) => {
    const qty = Math.max(0, nextQty);
    const res = await fetch("/api/inventory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: item.id,
        product: item.product,
        quantity: qty,
        available: qty > 0,
        source: "manual",
      }),
    });
    const data = await res.json();
    if (data?.ok) {
      await loadInventory();
      setStatusMsg(`Updated "${item.product}" stock to ${qty} ${item.unit}.`);
    }
  };

  const handleManualAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.product.trim()) return;
    const qty = Math.max(0, Number(newItem.quantity) || 0);
    const price = Math.max(0, Number(newItem.priceNaira) || 0);
    const res = await fetch("/api/inventory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        product: newItem.product.trim(),
        quantity: qty,
        unit: newItem.unit.trim() || "units",
        priceNaira: price || 25000,
        location: newItem.location.trim() || "Nigeria",
        available: qty > 0,
        source: "manual",
      }),
    });
    const data = await res.json();
    if (data?.ok && data.item) {
      await loadInventory();
      setStatusMsg(`Added "${data.item.product}" (${data.item.quantity} ${data.item.unit}) to live Marketplace.`);
      setNewItem({ product: "", quantity: "20", unit: "bags", priceNaira: "45000", location: "Kano" });
      setShowManualAdd(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-start justify-between gap-3 flex-wrap mb-4">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">
            🎙️ AgroVoice &amp; API Market Inventory Sync
          </h2>
          <p className="text-xs text-gray-500">
            Speak or type natural updates (or connect your external API) to update Marketplace stock &amp; availability in real time.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setShowManualAdd(s => !s)}
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
          >
            {showManualAdd ? "Close Form" : "+ Add / Edit Stock"}
          </button>
          <button
            type="button"
            onClick={() => setShowApi(s => !s)}
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200"
          >
            {showApi ? "Hide API Link" : "🔌 API Link"}
          </button>
          <Link
            href="/marketplace"
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-green-50 text-green-700 border border-green-200 hover:bg-green-100"
          >
            View Marketplace →
          </Link>
        </div>
      </div>

      {/* API Linking Snippet */}
      {showApi && (
        <div className="mb-4 bg-slate-900 text-slate-100 rounded-xl p-4 text-xs font-mono overflow-x-auto">
          <p className="text-emerald-400 font-bold mb-1">POST /api/inventory (Link POS, WhatsApp Bot, or Farm ERP)</p>
          <pre>{`curl -X POST https://isa-platform.ng/api/inventory \\
  -H "Content-Type: application/json" \\
  -d '{"product":"White Maize","quantity":60,"unit":"bags","available":true,"source":"api"}'`}</pre>
        </div>
      )}

      {/* Direct Dashboard Add / Update Stock Form */}
      {showManualAdd && (
        <form onSubmit={handleManualAdd} className="mb-4 bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-6 gap-2.5">
          <input
            value={newItem.product}
            onChange={e => setNewItem(s => ({ ...s, product: e.target.value }))}
            placeholder="Product name *"
            required
            className="sm:col-span-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs"
          />
          <input
            type="number"
            min={0}
            value={newItem.quantity}
            onChange={e => setNewItem(s => ({ ...s, quantity: e.target.value }))}
            placeholder="Qty"
            className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs"
          />
          <input
            value={newItem.unit}
            onChange={e => setNewItem(s => ({ ...s, unit: e.target.value }))}
            placeholder="Unit (bags/kg)"
            className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs"
          />
          <input
            type="number"
            min={0}
            value={newItem.priceNaira}
            onChange={e => setNewItem(s => ({ ...s, priceNaira: e.target.value }))}
            placeholder="Price (₦)"
            className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs"
          />
          <button
            type="submit"
            className="px-3 py-2 bg-emerald-600 text-white rounded-lg text-xs font-extrabold hover:bg-emerald-700"
          >
            Save to Market
          </button>
        </form>
      )}

      {/* Voice + Text Command Bar */}
      <form
        onSubmit={e => {
          e.preventDefault();
          void submitCommand(command, "agrovoice");
        }}
        className="flex flex-col sm:flex-row gap-2 mb-4"
      >
        <button
          type="button"
          onClick={handleVoiceCapture}
          className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all shrink-0 ${
            listening
              ? "bg-red-600 text-white animate-pulse"
              : "bg-emerald-600 text-white hover:bg-emerald-700"
          }`}
        >
          {listening ? "🎙️ Listening…" : "🎙️ Speak AgroVoice"}
        </button>
        <input
          value={command}
          onChange={e => setCommand(e.target.value)}
          placeholder='Try: "Add 50 bags of White Maize" or "Mark Puna Yam Tubers out of stock"'
          className="flex-1 px-3.5 py-2.5 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
        <button
          type="submit"
          className="px-4 py-2.5 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-gray-800 shrink-0"
        >
          Update Stock
        </button>
      </form>

      {statusMsg && (
        <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 mb-4">
          ✓ {statusMsg}
        </p>
      )}

      {/* Inventory List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {items.map(item => (
          <div key={item.id} className="rounded-xl border border-gray-200 p-3.5 bg-gray-50/50 flex flex-col justify-between gap-2">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-mono text-gray-400">{item.id}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    item.available ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.available ? "In Stock" : "Out of Stock"}
                </span>
              </div>
              <p className="text-sm font-extrabold text-gray-900">{item.product}</p>
              <p className="text-xs text-gray-600 mt-0.5">
                <strong>{item.quantity}</strong> {item.unit}
                {item.priceNaira ? ` · ₦${item.priceNaira.toLocaleString()}` : ""} · {item.location}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => void updateQty(item, item.quantity - 5)}
                className="px-2 py-1.5 rounded-lg text-xs font-bold border border-gray-200 bg-white text-gray-700 hover:bg-gray-100"
                title="Decrease by 5"
              >
                −5
              </button>
              <button
                type="button"
                onClick={() => void updateQty(item, item.quantity + 5)}
                className="px-2 py-1.5 rounded-lg text-xs font-bold border border-gray-200 bg-white text-gray-700 hover:bg-gray-100"
                title="Increase by 5"
              >
                +5
              </button>
              <button
                type="button"
                onClick={() => void toggleAvailability(item)}
                className="flex-1 py-1.5 rounded-lg text-[11px] font-bold border border-gray-200 bg-white text-gray-700 hover:border-emerald-400 hover:text-emerald-700 transition-all"
              >
                {item.available ? "Out of Stock" : "Restock"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
