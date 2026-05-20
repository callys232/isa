"use client";

import { useState, useRef } from "react";
import { useProfile } from "@/src/context/UserContext";
import LocationSelector, { LocationValue } from "@/src/forms/LocationSelector";
import { SOIL_TYPES, GROWING_SEASONS, NIGERIAN_STATES } from "@/src/mocks/mockNigerianConstants";

const STEPS = [
  { id: 1, label: "Personal Info",   emoji: "👤" },
  { id: 2, label: "Farm Details",    emoji: "🌾" },
  { id: 3, label: "Documents",       emoji: "📄" },
  { id: 4, label: "Payment",         emoji: "💳" },
];

const CROPS_LIST = [
  "Maize","Tomatoes","Cassava","Rice","Pepper","Cowpea","Soybeans",
  "Groundnuts","Onions","Yam","Sorghum","Millet","Cocoa","Cotton",
  "Sesame","Ginger","Watermelon","Plantain","Sweet Potato","Okra",
];

const BANKS = [
  "Access Bank","First Bank","GTBank","Zenith Bank","UBA","Polaris Bank",
  "Fidelity Bank","FCMB","Sterling Bank","Wema Bank","Keystone Bank",
  "Ecobank","Stanbic IBTC","Heritage Bank","Jaiz Bank (Islamic)",
];

const IRRIGATION_TYPES = ["Rain-fed","Drip Irrigation","Sprinkler","Flood/Furrow","None/Manual"];
const FARM_TYPES = ["Smallholder (<2ha)","Medium (2–10ha)","Commercial (10ha+)","Cooperative","Corporate/Agribusiness"];
const ID_TYPES = ["National ID (NIN)","International Passport","Driver's License","Voter's Card"];

interface Props { onClose?: () => void }

export default function EditProfileForm({ onClose }: Props) {
  const { profile, setProfile } = useProfile();
  const [step, setStep] = useState(1);
  const [saved, setSaved] = useState(false);
  const avatarRef = useRef<HTMLInputElement>(null);

  // Step 1 — Personal
  const [personal, setPersonal] = useState({
    name:   profile.name   || "",
    email:  profile.email  || "",
    phone:  profile.phone  || "",
    dob:    "",
    gender: "",
    bio:    "",
    avatar: profile.avatar || "",
  });

  // Step 2 — Farm
  const [location, setLocation] = useState<LocationValue>({ country:"Nigeria", countryCode:"NG", state: profile.state || "", city:"", display: profile.state || "" });
  const [farm, setFarm] = useState({
    farmName:   profile.farmName  || "",
    farmSize:   profile.farmSize  || "",
    numPlots:   "1",
    soilType:   "",
    irrigation: "",
    farmType:   "",
    experience: "",
    crops:      [] as string[],
    season:     "",
  });

  // Step 3 — Documents
  const [docs, setDocs] = useState({
    idType:        "",
    nin:           "",
    cac:           "",
    farmRegNum:    "",
    idFile:        null as File | null,
    cacFile:       null as File | null,
    farmCertFile:  null as File | null,
  });

  // Step 4 — Payment
  const [payment, setPayment] = useState({
    bankName:    "",
    accountNum:  "",
    accountName: "",
    bvn:         "",
  });

  const upP = (k: string, v: string) => setPersonal(p => ({ ...p, [k]: v }));
  const upF = (k: string, v: string) => setFarm(f => ({ ...f, [k]: v }));
  const upD = (k: string, v: string | File | null) => setDocs(d => ({ ...d, [k]: v }));
  const upPay = (k: string, v: string) => setPayment(p => ({ ...p, [k]: v }));

  const toggleCrop = (c: string) =>
    setFarm(f => ({ ...f, crops: f.crops.includes(c) ? f.crops.filter(x => x !== c) : [...f.crops, c] }));

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => upP("avatar", ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    setProfile({
      name:     personal.name,
      email:    personal.email,
      phone:    personal.phone,
      avatar:   personal.avatar,
      state:    location.state || location.city,
      farmName: farm.farmName,
      farmSize: farm.farmSize,
      joined:   profile.joined || new Date().toISOString().split("T")[0],
    });
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose?.(); }, 1400);
  };

  const inp = "w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors";

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2 flex-1">
            <button onClick={() => setStep(s.id)}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all
                ${step === s.id
                  ? "bg-green-600 text-white shadow-lg ring-4 ring-green-200 scale-110"
                  : step > s.id
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-500"}`}>
              {step > s.id ? "✓" : s.emoji}
            </button>
            <span className={`text-xs font-semibold hidden sm:block ${step === s.id ? "text-green-700" : "text-gray-400"}`}>
              {s.label}
            </span>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 ${step > s.id ? "bg-green-500" : "bg-gray-200"}`} />
            )}
          </div>
        ))}
      </div>

      {/* ── STEP 1: Personal Info ── */}
      {step === 1 && (
        <div className="space-y-5">
          <h3 className="font-extrabold text-gray-800 text-lg">Personal Information</h3>

          {/* Avatar upload */}
          <div className="flex items-center gap-5">
            <div
              onClick={() => avatarRef.current?.click()}
              className="w-24 h-24 rounded-2xl bg-gradient-to-br from-green-100 to-emerald-200 flex items-center justify-center overflow-hidden cursor-pointer border-2 border-dashed border-green-300 hover:border-green-500 transition-all group shrink-0"
            >
              {personal.avatar
                ? <img src={personal.avatar} alt="Profile" className="w-full h-full object-cover" />
                : <div className="text-center">
                    <div className="text-3xl mb-1 group-hover:scale-110 transition-transform">📷</div>
                    <div className="text-[10px] text-green-600 font-semibold">Upload Photo</div>
                  </div>
              }
            </div>
            <input ref={avatarRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            <div>
              <p className="font-semibold text-gray-700 text-sm">Profile Photo</p>
              <p className="text-xs text-gray-400 mt-0.5">JPG, PNG up to 5MB. Square image recommended.</p>
              <button onClick={() => avatarRef.current?.click()}
                className="mt-2 px-4 py-1.5 bg-green-50 text-green-700 border border-green-200 rounded-lg text-xs font-bold hover:bg-green-100 transition-all">
                {personal.avatar ? "Change Photo" : "Upload Photo"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { k:"name",  label:"Full Name",    type:"text",  ph:"Emeka Nwosu" },
              { k:"email", label:"Email Address", type:"email", ph:"you@email.com" },
              { k:"phone", label:"WhatsApp / Phone", type:"tel", ph:"+234 800 000 0000" },
              { k:"dob",   label:"Date of Birth", type:"date",  ph:"" },
            ].map(({ k, label, type, ph }) => (
              <div key={k}>
                <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
                <input type={type} placeholder={ph}
                  value={personal[k as keyof typeof personal] as string}
                  onChange={e => upP(k, e.target.value)} className={inp} />
              </div>
            ))}

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Gender</label>
              <select value={personal.gender} onChange={e => upP("gender", e.target.value)} className={inp}>
                <option value="">Select…</option>
                {["Male","Female","Prefer not to say"].map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Bio (optional)</label>
            <textarea rows={3} value={personal.bio} onChange={e => upP("bio", e.target.value)}
              placeholder="Tell us a bit about yourself and your farming experience…"
              className={`${inp} resize-none`} />
          </div>
        </div>
      )}

      {/* ── STEP 2: Farm Details ── */}
      {step === 2 && (
        <div className="space-y-5">
          <h3 className="font-extrabold text-gray-800 text-lg">Farm Information</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { k:"farmName",   label:"Farm / Business Name", ph:"Green Valley Farms" },
              { k:"farmSize",   label:"Total Farm Size (hectares)", ph:"5.5" },
              { k:"numPlots",   label:"Number of Farm Plots", ph:"3" },
              { k:"experience", label:"Years of Farming Experience", ph:"8" },
            ].map(({ k, label, ph }) => (
              <div key={k}>
                <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
                <input placeholder={ph} value={farm[k as keyof typeof farm] as string}
                  onChange={e => upF(k, e.target.value)} className={inp} />
              </div>
            ))}

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Soil Type</label>
              <select value={farm.soilType} onChange={e => upF("soilType", e.target.value)} className={inp}>
                <option value="">Select…</option>
                {SOIL_TYPES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Irrigation Type</label>
              <select value={farm.irrigation} onChange={e => upF("irrigation", e.target.value)} className={inp}>
                <option value="">Select…</option>
                {IRRIGATION_TYPES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Farm Type</label>
              <select value={farm.farmType} onChange={e => upF("farmType", e.target.value)} className={inp}>
                <option value="">Select…</option>
                {FARM_TYPES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Primary Growing Season</label>
              <select value={farm.season} onChange={e => upF("season", e.target.value)} className={inp}>
                <option value="">Select…</option>
                {GROWING_SEASONS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <LocationSelector label="Farm Location" value={location} onChange={setLocation} />

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-2">
              Primary Crops Grown <span className="text-gray-400">(select all that apply)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {CROPS_LIST.map(c => (
                <button key={c} type="button" onClick={() => toggleCrop(c)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all hover:scale-105 active:scale-95
                    ${farm.crops.includes(c)
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-green-300"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── STEP 3: Documents ── */}
      {step === 3 && (
        <div className="space-y-5">
          <h3 className="font-extrabold text-gray-800 text-lg">Registration & Legal Documents</h3>
          <p className="text-sm text-gray-500">Verified farmers get a blue ✓ badge and priority access to premium features. All documents are encrypted and never shared.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">ID Type</label>
              <select value={docs.idType} onChange={e => upD("idType", e.target.value)} className={inp}>
                <option value="">Select…</option>
                {ID_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">NIN / ID Number</label>
              <input placeholder="Enter your ID number" value={docs.nin}
                onChange={e => upD("nin", e.target.value)} className={inp} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">CAC Registration Number <span className="text-gray-400">(optional)</span></label>
              <input placeholder="RC 1234567" value={docs.cac}
                onChange={e => upD("cac", e.target.value)} className={inp} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Farm Registration Number <span className="text-gray-400">(optional)</span></label>
              <input placeholder="FRN-2024-XXXXX" value={docs.farmRegNum}
                onChange={e => upD("farmRegNum", e.target.value)} className={inp} />
            </div>
          </div>

          {[
            { key:"idFile",       label:"Government-Issued ID",          accept:"image/*,.pdf" },
            { key:"cacFile",      label:"CAC Certificate (optional)",    accept:"image/*,.pdf" },
            { key:"farmCertFile", label:"Farm Registration Cert (optional)", accept:"image/*,.pdf" },
          ].map(({ key, label, accept }) => (
            <div key={key}>
              <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
              <label className={`flex items-center gap-3 cursor-pointer border-2 border-dashed rounded-xl px-4 py-3 transition-all
                ${docs[key as keyof typeof docs] ? "border-green-400 bg-green-50" : "border-gray-200 hover:border-green-300 hover:bg-gray-50"}`}>
                <span className="text-xl">{docs[key as keyof typeof docs] ? "✅" : "📎"}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-700">
                    {docs[key as keyof typeof docs]
                      ? (docs[key as keyof typeof docs] as File).name
                      : "Click to upload"}
                  </p>
                  <p className="text-[10px] text-gray-400">PDF, JPG, PNG · Max 10MB</p>
                </div>
                <input type="file" accept={accept} className="hidden"
                  onChange={e => upD(key, e.target.files?.[0] ?? null)} />
              </label>
            </div>
          ))}

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3 text-sm text-blue-700">
            <span className="shrink-0 mt-0.5">🔐</span>
            <span>All uploaded documents are encrypted with AES-256 and accessible only by ISA's verification team. Verification typically takes 24–48 hours.</span>
          </div>
        </div>
      )}

      {/* ── STEP 4: Payment ── */}
      {step === 4 && (
        <div className="space-y-5">
          <h3 className="font-extrabold text-gray-800 text-lg">Payment & Bank Details</h3>
          <p className="text-sm text-gray-500">Required to receive rental income and refunds. Secured by Paystack.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Bank Name</label>
              <select value={payment.bankName} onChange={e => upPay("bankName", e.target.value)} className={inp}>
                <option value="">Select bank…</option>
                {BANKS.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            {[
              { k:"accountNum",  label:"Account Number",  ph:"0123456789", type:"tel" },
              { k:"accountName", label:"Account Name",    ph:"EMEKA NWOSU",type:"text" },
              { k:"bvn",         label:"BVN (optional)",  ph:"22xxxxxxxxx", type:"tel" },
            ].map(({ k, label, ph, type }) => (
              <div key={k}>
                <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
                <input type={type} placeholder={ph} value={payment[k as keyof typeof payment]}
                  onChange={e => upPay(k, e.target.value)} className={inp} />
              </div>
            ))}
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-700 flex items-start gap-3">
            <span className="shrink-0 mt-0.5">💰</span>
            <span>Rental income and marketplace proceeds are deposited within 24 hours of confirmed delivery. Minimum withdrawal: ₦5,000.</span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex gap-3 mt-8 pt-6 border-t border-gray-100">
        {step > 1 && (
          <button onClick={() => setStep(s => s - 1)}
            className="px-6 py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:border-gray-400 transition-all">
            ← Back
          </button>
        )}
        {step < 4 ? (
          <button onClick={() => setStep(s => s + 1)}
            className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-extrabold
                       hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5 transition-all shadow-md">
            Continue →
          </button>
        ) : (
          <button onClick={handleSave}
            className={`flex-1 py-3 rounded-xl font-extrabold text-sm transition-all shadow-md
              ${saved
                ? "bg-green-500 text-white"
                : "bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600 hover:shadow-lg hover:-translate-y-0.5"}`}>
            {saved ? "✅ Profile Saved!" : "Save Profile"}
          </button>
        )}
      </div>
    </div>
  );
}
