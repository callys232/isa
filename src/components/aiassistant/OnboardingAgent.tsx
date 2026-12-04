"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/src/context/UserContext";
import RegisterCard from "@/src/forms/RegisterCard";
import TourCard, { TourStep } from "@/src/forms/TourCard";
import GuideCard, { GuideStep } from "@/src/forms/GuideCard";
import PricingCard from "@/src/forms/PricingCard";

// ── Card types ────────────────────────────────────────────────────
type CardType = "text" | "register" | "tour" | "service-guide" | "pricing" | "welcome" | "feature-list";

interface FeatureItem { emoji: string; label: string; desc: string; href: string; badge?: string; free: boolean }

interface BotCard {
  type:         CardType;
  text?:        string;
  tourTitle?:   string;
  guideTitle?:  string;
  links?:       { label: string; href: string }[];
  quickReplies?: string[];
  features?:    FeatureItem[];
}

interface Msg { id: number; role: "user" | "bot"; card: BotCard }

// ── Tour data — updated for new system ───────────────────────────
const TOURS: Record<string, TourStep[]> = {
  marketplace: [
    { icon:"🔍", title:"Browse & Filter",       desc:"Search by category — Crops, Seeds, Fertilizer, Equipment. Filter by state, price, and seller rating.", action:{ label:"Browse Marketplace", href:"/marketplace" } },
    { icon:"📋", title:"View Listing Details",   desc:"Click any listing for full details — price, seller rating, delivery options, and direct seller contact.", action:{ label:"Open Marketplace", href:"/marketplace" } },
    { icon:"💰", title:"Escrow-Protected Payments", desc:"ISA holds your payment until you confirm delivery. Funds only released when you're satisfied.", action: undefined },
    { icon:"✅", title:"Verified Sellers",        desc:"All sellers are identity-verified. Ratings and reviews from real buyers help you shop confidently.", action: undefined },
    { icon:"🚜", title:"Equipment Rental Hub",   desc:"Rent tractors, drones, sprayers, cold storage, and farm trucks — daily, weekly, or monthly rates.", action:{ label:"Browse Rentals", href:"/marketplace/rentals" } },
    { icon:"🛒", title:"Post Your Listing",       desc:"Premium users can list their own produce, seeds, or equipment for buyers across the platform.", action:{ label:"View Plans", href:"/premium" } },
  ],

  rentals: [
    { icon:"🔍", title:"Browse Equipment",       desc:"Filter by category — Tractors, Drones, Sprayers, Irrigation, Cold Storage, Trucks, Logistics.", action:{ label:"Browse Rentals", href:"/marketplace/rentals" } },
    { icon:"🔄", title:"Rent or Buy",            desc:"Every implement supports both rental (daily/weekly/monthly) and outright purchase. Toggle the mode on each card.", action: undefined },
    { icon:"👷", title:"Operator Included",      desc:"Many implements come with a certified, experienced operator — no need to hire separately.", action: undefined },
    { icon:"🚛", title:"Farm Trucks & Logistics",desc:"Move produce from farm to market, or deliver inputs to your farm. Open-bed, refrigerated, and 4WD options available.", action:{ label:"View Trucks", href:"/marketplace/rentals" } },
    { icon:"📋", title:"My Rentals",             desc:"Track all your active and past rentals, leave reviews, and manage deposit refunds from your account.", action:{ label:"My Rentals", href:"/marketplace/rentals/my-rentals" } },
    { icon:"🏭", title:"List Your Equipment",    desc:"Own a tractor or truck? List it on ISA and earn rental income from verified farmers — ISA handles bookings.", action:{ label:"List Equipment", href:"/marketplace/rentals/list-equipment" } },
    { icon:"💰", title:"Commission Transparency",desc:"ISA earns 8–12% commission per transaction. The price you see is the price you pay — no hidden fees.", action: undefined },
  ],

  dashboard: [
    { icon:"🗺️", title:"Select Your Farm",      desc:"Use the farm selector in the header to switch between your registered farms and plots.", action:{ label:"Open Dashboard", href:"/dashboard" } },
    { icon:"📡", title:"Live Sensor Readings",  desc:"Real-time soil moisture, temperature, pH, and nitrogen from IoT sensors in your fields.", action:{ label:"View Sensors", href:"/dashboard" } },
    { icon:"🌦️", title:"Weather Intelligence",  desc:"7-day AI weather forecast for your specific farm location — plan irrigation and harvests around rainfall.", action: undefined },
    { icon:"🔔", title:"Smart Alerts",           desc:"Automated alerts for soil deficiency, pest activity, and weather risks. Critical events trigger instant notifications.", action: undefined },
    { icon:"🚜", title:"Equipment Rental Widget",desc:"See your active rentals, upcoming returns, and AI-suggested equipment — all inside your dashboard.", action:{ label:"My Equipment", href:"/account?tab=rentals" } },
    { icon:"📊", title:"Farm Analytics",         desc:"Track spend by category, crop health scores, yield projections, and team productivity over time.", action:{ label:"View Analytics", href:"/account?tab=analytics" } },
  ],

  ai: [
    { icon:"🌱", title:"Plant Advisor",          desc:"Enter your state, soil type, season, and goal — get ranked crop recommendations with yield and revenue projections.", action:{ label:"Try Plant Advisor", href:"/ai-advisor" } },
    { icon:"🐛", title:"Pest Detector",          desc:"Upload a photo of an affected plant — the AI identifies the pest or disease and gives a treatment protocol instantly.", action:{ label:"Try Pest Detector", href:"/ai-advisor" } },
    { icon:"📊", title:"Yield Predictor ⭐",     desc:"Model your expected harvest by entering seed quality, irrigation, and fertilizer inputs. Premium only.", action:{ label:"Upgrade to Unlock", href:"/premium" } },
    { icon:"📈", title:"Price Forecaster ⭐",    desc:"See 30/60/90-day price forecasts and the optimal selling window for any crop. Premium only.", action:{ label:"Upgrade to Unlock", href:"/premium" } },
    { icon:"🌾", title:"Farm Intelligence",      desc:"Combined analysis — soil upload, crop rankings, pest alerts, equipment guide, and yield estimate in one full report.", action:{ label:"Open AI Hub", href:"/aiassistant" } },
    { icon:"🤖", title:"Floating Farm AI",       desc:"The ISA chat bubble (bottom-right) is available on every page once you're signed in. Ask anything, anytime.", action: undefined },
  ],

  invoice: [
    { icon:"➕", title:"Create an Invoice",     desc:"Click 'New Invoice' and fill in client name, email, due date, and currency. Takes 60 seconds.", action:{ label:"Go to Invoice", href:"/invoice" } },
    { icon:"📝", title:"Add Line Items",        desc:"Add each product or service with quantity, unit price, discount %, and tax %. Totals calculate automatically.", action: undefined },
    { icon:"👁",  title:"Review & Preview",     desc:"Step 3 shows a full print-ready preview. Check all details before generating.", action: undefined },
    { icon:"🖨",  title:"Download PDF",          desc:"Click 'Print / PDF' to export a professional branded invoice ready to send to clients.", action: undefined },
    { icon:"✅", title:"Mark as Paid",           desc:"Once payment is received, mark the invoice Paid — it moves to revenue tracking in your account dashboard.", action:{ label:"View Invoices", href:"/account?tab=invoices" } },
    { icon:"📊", title:"Invoice Analytics",     desc:"Track paid, pending, and overdue invoices with total revenue summaries in your account.", action:{ label:"Invoice Dashboard", href:"/account?tab=invoices" } },
  ],

  schedule: [
    { icon:"☀️", title:"Today View",           desc:"Start every morning with Today — see overdue tasks in red, today's work, and upcoming preview.", action:{ label:"Open Schedule", href:"/schedule" } },
    { icon:"📅", title:"Week Calendar",        desc:"7-day grid view of all tasks, colour-coded by priority. Navigate weeks with ← → arrows.", action: undefined },
    { icon:"🗂",  title:"Kanban Board",         desc:"Drag-style view with 4 columns: To Do → In Progress → Overdue → Completed. See your workflow at a glance.", action: undefined },
    { icon:"📋", title:"List / Table View",    desc:"Sortable table of all tasks with inline status toggles, assignee, farm, and subtask progress.", action: undefined },
    { icon:"⚡", title:"Quick-Add Bar",         desc:"Type any task at the top and press Enter — it appears instantly in your Today and List views.", action: undefined },
    { icon:"🤖", title:"AI Task Suggestions",  desc:"Click '🤖 AI Suggestions' to get 5 season-aware task recommendations based on your crops and weather.", action:{ label:"Open Schedule", href:"/schedule" } },
    { icon:"✅", title:"Subtasks & Progress",  desc:"Break any task into subtasks. Progress bar auto-calculates as you tick them off.", action: undefined },
  ],

  account: [
    { icon:"📊", title:"Overview Dashboard",   desc:"See all your stats at a glance — active rentals, purchases, invoices, videos, and farm performance.", action:{ label:"My Account", href:"/account" } },
    { icon:"📈", title:"Analytics",            desc:"Monthly spend chart, crop health scores, category breakdown, and AI-generated spend insights.", action:{ label:"View Analytics", href:"/account?tab=analytics" } },
    { icon:"🚜", title:"My Rentals",           desc:"Track all active and past equipment rentals. Leave reviews. Request extensions. Rent again in one click.", action:{ label:"My Rentals", href:"/account?tab=rentals" } },
    { icon:"🛒", title:"My Purchases",         desc:"Full history of marketplace purchases with delivery status, seller info, and re-order links.", action:{ label:"Purchases", href:"/account?tab=purchases" } },
    { icon:"🎬", title:"My Videos & Drafts",   desc:"Manage your uploaded farming videos and work-in-progress drafts before publishing.", action:{ label:"My Videos", href:"/account?tab=videos" } },
    { icon:"📄", title:"My Invoices",          desc:"All invoices — paid, pending, overdue, and drafts. Create new invoices directly from here.", action:{ label:"Invoices", href:"/account?tab=invoices" } },
    { icon:"⭐", title:"My Plan & Billing",    desc:"See current plan benefits, what you're missing, and upgrade with one click. Manage billing details.", action:{ label:"My Plan", href:"/account?tab=plan" } },
    { icon:"👤", title:"Profile & Documents",  desc:"4-step profile: personal info + photo → farm details → ID/CAC documents → bank/payment info.", action:{ label:"Edit Profile", href:"/account?tab=profile" } },
  ],
};

// ── Step-by-step guides — updated for new system ─────────────────
const GUIDES: Record<string, { title: string; icon: string; steps: GuideStep[] }> = {
  "how to register": {
    title:"How to Create Your ISA Account", icon:"🌱",
    steps:[
      { step:1, title:"Click 'Sign Up' in the top navbar",    detail:"Find the green 'Sign up' button in the top-right of any page. Or go to /signup directly." },
      { step:2, title:"Fill in Step 1 — your details",       detail:"Enter your full name, email address, phone number, and a password (min. 8 characters)." },
      { step:3, title:"Choose your plan",                    detail:"Select Free (₦0/month — no card needed), or choose Premium from the plan options shown." },
      { step:4, title:"Accept terms and submit",             detail:"Tick the Terms & Privacy checkbox and click 'Get Started Free'. It takes about 30 seconds." },
      { step:5, title:"You land on your Account dashboard",  detail:"After signup you go to /account — explore your rentals, analytics, invoices, and profile." },
      { step:6, title:"Complete your profile",               detail:"Go to Account → Profile & Settings. Fill in farm details, upload your photo, and add documents for verification." },
    ],
  },

  "how to rent equipment": {
    title:"How to Rent Farm Equipment", icon:"🚜",
    steps:[
      { step:1, title:"Go to Equipment Rental Hub",          detail:"Click 'Rentals' in the navbar or visit /marketplace/rentals. Browse 50+ verified implements." },
      { step:2, title:"Filter by what you need",            detail:"Use the category pills (Tractor, Drone, Truck, Irrigation, etc.) or search by name or location." },
      { step:3, title:"Toggle Rent vs Buy",                 detail:"Each card has a Rent / Buy toggle. For rental, choose Daily, Weekly, or Monthly pricing." },
      { step:4, title:"Click 'Rent This Equipment'",        detail:"Opens the full detail page with specs, provider info, subtasks, and a booking form." },
      { step:5, title:"Set duration and confirm",           detail:"Choose your rental period, see the full price breakdown with deposit, and confirm your request." },
      { step:6, title:"Provider confirms within 2 hours",   detail:"You'll get a WhatsApp/SMS confirmation. Track your rental in Account → My Rentals." },
    ],
  },

  "how to list equipment": {
    title:"How to List Your Equipment for Rent", icon:"🏭",
    steps:[
      { step:1, title:"Go to List Your Equipment",          detail:"Visit /marketplace/rentals/list-equipment or click '+ List Equipment' on the Rentals page." },
      { step:2, title:"Step 1 — Your information",          detail:"Enter your name/company, phone, email, and select your state of operation." },
      { step:3, title:"Step 2 — Equipment details",         detail:"Select category, add a title, detailed description, number of units, and tick operator/delivery options." },
      { step:4, title:"Step 3 — Set pricing",               detail:"Enter daily, weekly, and monthly rental rates. Add a refundable deposit amount. ISA earns 8–12% commission." },
      { step:5, title:"Step 4 — Review and submit",         detail:"Review your listing summary and submit. ISA verifies within 24 hours, then your listing goes live." },
    ],
  },

  "how to sell": {
    title:"How to Sell on the Marketplace", icon:"🛒",
    steps:[
      { step:1, title:"Upgrade to Premium",                 detail:"Selling on the marketplace requires a Premium or Admin plan. Visit /premium to upgrade." },
      { step:2, title:"Open the Marketplace",               detail:"Click 'Marketplace' in the navbar." },
      { step:3, title:"Click '+ Sell on Marketplace'",      detail:"The green/purple banner at the top of the marketplace page has the Sell button." },
      { step:4, title:"Fill in listing details",            detail:"Enter product title, category, price per unit, quantity available, state, and a full description." },
      { step:5, title:"Publish and receive orders",         detail:"Your listing goes live immediately. Buyers contact you through the platform's secure messaging." },
    ],
  },

  "how to complete profile": {
    title:"How to Complete Your Farm Profile", icon:"👤",
    steps:[
      { step:1, title:"Go to Account → Profile & Settings", detail:"Visit /account and click the 'Profile & Settings' tab in the sidebar." },
      { step:2, title:"Step 1 — Personal Info + Photo",    detail:"Upload a profile photo (drag-and-drop or click). Fill in name, email, phone, date of birth, and bio." },
      { step:3, title:"Step 2 — Farm Information",         detail:"Add farm name, size (hectares), location, soil type, irrigation type, farm type, and select your crops grown." },
      { step:4, title:"Step 3 — Registration Documents",   detail:"Upload your government-issued ID, CAC certificate (if applicable), and farm registration documents for verification." },
      { step:5, title:"Step 4 — Payment & Bank Details",   detail:"Add your bank name, account number, and account name to receive rental income and refunds." },
      { step:6, title:"Save — get your verified badge",    detail:"After document review (24–48h), your profile gets a blue ✓ badge — trusted by buyers and renters." },
    ],
  },

  "how to create invoice": {
    title:"How to Create an Invoice", icon:"📄",
    steps:[
      { step:1, title:"Sign in and go to Invoice",         detail:"Visit /invoice from the navbar. Free users get 5 invoices/month; Premium users get unlimited." },
      { step:2, title:"Click 'New Invoice'",                detail:"Enter client name, email, due date, and select currency (NGN, USD, GBP, etc.) in Step 1." },
      { step:3, title:"Add line items",                    detail:"Step 2: add each product/service with quantity, unit price, tax %, and discount %. Totals auto-calculate." },
      { step:4, title:"Review and generate",               detail:"Step 3 shows a full print-ready preview. Make any edits, then click 'Generate'." },
      { step:5, title:"Download PDF and track",            detail:"Click 'Print / PDF'. Once paid, mark as Paid — it appears in your Account invoice analytics." },
    ],
  },

  "how to use schedule": {
    title:"How to Use the Farm Schedule", icon:"📅",
    steps:[
      { step:1, title:"Open Schedule from the navbar",     detail:"Sign in and click 'Schedule'. You'll land on Today View — overdue tasks at the top, today's tasks below." },
      { step:2, title:"Quick-add a task",                  detail:"Type any task in the top bar and press Enter — it's instantly added to your Today list." },
      { step:3, title:"Use the 3-step Create modal",       detail:"Click '+ New Task' for the full form: Core details → When & Who → Subtasks & Notes." },
      { step:4, title:"Switch views for different contexts",detail:"Today (morning focus), Week (7-day calendar), Board (Kanban by status), List (sortable table)." },
      { step:5, title:"Get AI Task Suggestions",           detail:"Click '🤖 AI Suggestions' — 5 season-aware farm task recommendations appear. Click '+ Add' to use any." },
      { step:6, title:"Track progress with subtasks",      detail:"Add subtasks in the Create modal. Progress bar auto-calculates as you tick them off in the detail drawer." },
    ],
  },

  "how to use ai": {
    title:"How to Use the AI Farm Advisor", icon:"🤖",
    steps:[
      { step:1, title:"Sign in and open AI Hub",           detail:"Click 'AI Hub' in the navbar. You see 4 tabs: Onboarding Guide, AI Advisor, Farm Intelligence, AI Hub." },
      { step:2, title:"Plant Advisor — free",              detail:"Select your state, season, soil type, farm size, and goal. Click 'Get Recommendations' for ranked crops." },
      { step:3, title:"Pest Detector — free",             detail:"Upload a photo of an affected crop. AI identifies the pest/disease and gives a treatment protocol." },
      { step:4, title:"Yield Predictor — Premium",        detail:"Enter seed quality, irrigation type, fertilizer level, and farm size to get yield + revenue projections." },
      { step:5, title:"Price Forecaster — Premium",       detail:"Choose a crop to see 30/60/90-day price forecasts and the optimal selling window." },
      { step:6, title:"Use the floating advisor",          detail:"The green 🌾 bubble (bottom-right) is available on every page after sign-in. Ask any farming question." },
    ],
  },
};

// ── Default quick replies ────────────────────────────────────────
const DEFAULT_QUICK = [
  "How do I register?",
  "Tour the Marketplace",
  "How to rent equipment?",
  "Show AI tools",
  "Tour my Account",
  "What's free?",
  "View pricing",
];

// ── Intent resolver — updated for new system ─────────────────────
function resolve(input: string, loggedIn: boolean): BotCard {
  const q = input.toLowerCase().trim();

  // ── Auth / account ────────────────────────────────────────────
  if (q.includes("register") || q.includes("sign up") || q.includes("create account") || q.includes("join"))
    return { type:"register", text:"Let's get you started! Fill in the quick form below:", quickReplies:["Tour the Marketplace","How to rent equipment?","View pricing"] };

  if ((q.includes("log in") || q.includes("login") || q.includes("sign in")) && !loggedIn)
    return { type:"text", text:"To log in, click the **'Log in'** button in the top-right of the navbar, or go to /login.\n\nOnce signed in, you'll have access to your personal dashboard, rentals, invoices, and full AI tools.", links:[{ label:"Log In", href:"/login" }], quickReplies:["How do I register?","What's free?","View pricing"] };

  if (q.includes("account") || q.includes("my account") || q.includes("profile"))
    return { type:"tour", tourTitle:"account", text:"Here's a tour of your ISA Account dashboard:", quickReplies:["How to complete profile?","How to rent equipment?","View pricing"] };

  if (q.includes("complete profile") || q.includes("upload documents") || q.includes("verification") || q.includes("verify"))
    return { type:"service-guide", guideTitle:"how to complete profile", text:"Here's how to complete your farm profile and get verified:", quickReplies:["Tour my Account","How to rent equipment?","View pricing"] };

  // ── Equipment rental ──────────────────────────────────────────
  if (q.includes("how to rent") || q.includes("how do i rent") || q.includes("renting"))
    return { type:"service-guide", guideTitle:"how to rent equipment", text:"Here's how to rent farm equipment on ISA:", quickReplies:["Tour Equipment Rentals","How to list equipment?","What's free?"] };

  if (q.includes("how to list") || q.includes("list equipment") || q.includes("become provider"))
    return { type:"service-guide", guideTitle:"how to list equipment", text:"Here's how to list your equipment for rent on ISA:", quickReplies:["Tour Equipment Rentals","View pricing","Tour the Marketplace"] };

  if (q.includes("rental") || q.includes("rent") || q.includes("tractor") || q.includes("truck") || q.includes("drone equipment") || q.includes("equipment hire"))
    return { type:"tour", tourTitle:"rentals", text:"Here's a tour of the ISA Equipment Rental Hub:", quickReplies:["How to rent equipment?","How to list equipment?","Tour the Marketplace"] };

  // ── Marketplace ───────────────────────────────────────────────
  if (q.includes("how to sell") || q.includes("post listing") || q.includes("sell on"))
    return { type:"service-guide", guideTitle:"how to sell", text:"Here's how to sell on the ISA Marketplace:", quickReplies:["Tour the Marketplace","How do I register?","View pricing"] };

  if (q.includes("marketplace") || q.includes("market") || q.includes("buy") || q.includes("sell") || q.includes("listings"))
    return { type:"tour", tourTitle:"marketplace", text:"Here's a tour of the ISA Marketplace:", quickReplies:["How to rent equipment?","Tour the Dashboard","Show AI tools"] };

  // ── Dashboard ─────────────────────────────────────────────────
  if (q.includes("dashboard") || q.includes("sensor") || q.includes("iot") || q.includes("monitor") || q.includes("weather"))
    return { type:"tour", tourTitle:"dashboard", text:"Here's a tour of your Farm Intelligence Dashboard:", quickReplies:["Show AI tools","Tour the Marketplace","How to rent equipment?"] };

  // ── AI tools ──────────────────────────────────────────────────
  if ((q.includes("how to use") || q.includes("how do i use")) && (q.includes("ai") || q.includes("advisor")))
    return { type:"service-guide", guideTitle:"how to use ai", text:"Here's how to use the ISA AI tools:", quickReplies:["Tour the Marketplace","View pricing","How do I register?"] };

  if (q.includes("ai") || q.includes("advisor") || q.includes("pest") || q.includes("crop advice") || q.includes("yield") || q.includes("plant advisor"))
    return { type:"tour", tourTitle:"ai", text:"Here's a tour of the ISA AI tools:", quickReplies:["How to use AI?","Tour the Marketplace","View pricing"] };

  // ── Invoice ───────────────────────────────────────────────────
  if ((q.includes("how to") || q.includes("how do i")) && q.includes("invoice"))
    return { type:"service-guide", guideTitle:"how to create invoice", text:"Here's how to create a professional farm invoice:", quickReplies:["View pricing","Tour the Marketplace","Show AI tools"] };

  if (q.includes("invoice") || q.includes("bill") || q.includes("payment record"))
    return { type:"tour", tourTitle:"invoice", text:"Here's a tour of the Invoice Manager:", quickReplies:["How to create invoice?","View pricing","Tour the Marketplace"] };

  // ── Schedule ──────────────────────────────────────────────────
  if ((q.includes("how to use") || q.includes("how do i use")) && q.includes("schedule"))
    return { type:"service-guide", guideTitle:"how to use schedule", text:"Here's how to use the new ISA Farm Schedule:", quickReplies:["Tour the Schedule","Tour the Marketplace","Show AI tools"] };

  if (q.includes("schedule") || q.includes("task") || q.includes("calendar") || q.includes("kanban"))
    return { type:"tour", tourTitle:"schedule", text:"Here's a tour of the ISA Farm Schedule:", quickReplies:["How to use schedule?","View pricing","Tour the Marketplace"] };

  // ── What's free ───────────────────────────────────────────────
  if (q.includes("free") || q.includes("what") || q.includes("included") || q.includes("without paying"))
    return {
      type: "text",
      text: "On the **Free plan** you can:\n\n✅ Browse Marketplace (all listings)\n✅ Browse Equipment Rentals\n✅ Plant Advisor AI\n✅ Pest Detector AI\n✅ Farm Awareness Hub & Videos\n✅ 5 Invoices per month\n✅ Up to 5 active Schedule tasks\n✅ Request equipment rental quotes\n✅ Onboarding Guide\n\n🔒 **Premium unlocks:** Posting listings, Yield Predictor, Price Forecaster, Unlimited invoices/tasks, Rental bookings, Full AI hub, Videos uploads & analytics.",
      links:[{ label:"See All Plans", href:"/premium" }],
      quickReplies:["How do I register?","View pricing","How to rent equipment?"],
    };

  // ── Pricing ───────────────────────────────────────────────────
  if (q.includes("price") || q.includes("pricing") || q.includes("plan") || q.includes("upgrade") || q.includes("cost") || q.includes("premium") || q.includes("subscribe"))
    return { type:"pricing", text:"Here are the ISA plans:", quickReplies:["How do I register?","Tour the Marketplace","Show AI tools"] };

  // ── Contact / support ─────────────────────────────────────────
  if (q.includes("contact") || q.includes("support") || q.includes("help") || q.includes("talk to"))
    return {
      type: "text",
      text: "Need to reach the ISA team?\n\n📧 **Email:** hello@isa-platform.ng\n📱 **WhatsApp:** +234 800 ISA FARM\n📝 **Contact Form:** Fill in your query and we respond within 2 business hours.",
      links:[{ label:"Open Contact Page", href:"/contact" }],
      quickReplies:["View pricing","How do I register?","Tour the Marketplace"],
    };

  // ── Fallback ──────────────────────────────────────────────────
  return {
    type: "text",
    text: "I can help with feature tours, step-by-step guides, and plan questions. Try one of the quick options below!",
    quickReplies: DEFAULT_QUICK,
  };
}

// ── Text renderer ────────────────────────────────────────────────
function renderText(text: string) {
  return text.split("\n").map((line, i) => {
    if (!line.trim()) return <div key={i} className="h-1.5" />;
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((p, j) =>
      p.startsWith("**") ? <strong key={j}>{p.slice(2, -2)}</strong> : p
    );
    return <p key={i} className="text-sm text-gray-800 leading-relaxed">{parts}</p>;
  });
}

// ── Main component ───────────────────────────────────────────────
export default function OnboardingAgent() {
  const { plan, loggedIn, profile } = useAuth();
  const [msgs,   setMsgs]   = useState<Msg[]>([]);
  const [input,  setInput]  = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Build context-aware welcome message
  const WELCOME: Msg = {
    id: 0, role: "bot",
    card: {
      type: "welcome",
      text: loggedIn
        ? `👋 Welcome back${profile.name ? `, **${profile.name.split(" ")[0]}**` : ""}!\n\nI'm your ISA Guide. You're on the **${plan}** plan.\n\nI can:\n• **Tour any feature** — Rentals, Marketplace, Dashboard, Schedule, Invoice, Account\n• **Walk you step-by-step** through any task\n• **Answer questions** about plans, pricing, and features\n\nWhat do you need?`
        : "👋 Welcome to ISA Platform! I'm your Onboarding Guide.\n\nI can:\n• **Register you** right here with a quick form\n• **Tour any feature** — Rentals, Marketplace, Dashboard, AI, Invoice, Schedule\n• **Guide you step-by-step** through any task\n• **Answer questions** about plans, pricing, and features\n\nWhat would you like to do first?",
      quickReplies: loggedIn
        ? ["Tour Equipment Rentals", "How to rent equipment?", "Tour my Account", "Show AI tools", "What's in my plan?"]
        : DEFAULT_QUICK,
    },
  };

  // Initialize on first render
  useEffect(() => {
    setMsgs([WELCOME]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loggedIn]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs(m => [...m, { id: Date.now(), role: "user", card: { type: "text", text } }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const card = resolve(text, loggedIn);
      setMsgs(m => [...m, { id: Date.now() + 1, role: "bot", card }]);
      setTyping(false);
    }, 500 + Math.random() * 400);
  };

  const lastBot = [...msgs].reverse().find(m => m.role === "bot");
  const quickReplies = lastBot?.card.quickReplies ?? DEFAULT_QUICK;

  // ── Sidebar items — updated ──────────────────────────────────
  const SIDEBAR_ITEMS = [
    loggedIn ? null : ["📝", "Register",              "How do I register?"],
    loggedIn ? ["👤", "My Account Tour",    "Tour my Account"]   : null,
    ["🚜", "Equipment Rentals",  "Tour Equipment Rentals"],
    ["🛒", "Marketplace Tour",   "Tour the Marketplace"],
    ["📡", "Dashboard Tour",     "Tour the Dashboard"],
    ["🤖", "AI Tools Tour",      "Show AI tools"],
    ["📅", "Farm Schedule",      "Tour the Farm Schedule"],
    ["📄", "Invoice Guide",      "How to create invoice?"],
    ["🔑", "How to Rent",        "How to rent equipment?"],
    ["🏭", "List Equipment",     "How to list equipment?"],
    ["💰", "Pricing & Plans",    "View pricing"],
    ["📞", "Contact Support",    "Contact ISA support"],
  ].filter(Boolean) as [string, string, string][];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

      {/* ── Chat pane ── */}
      <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col"
        style={{ height: "680px" }}>

        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 px-5 py-4 flex items-center gap-3 shrink-0">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">🌾</div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-300 rounded-full border-2 border-green-700 animate-pulse" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-extrabold text-sm">ISA Onboarding Guide</p>
            <p className="text-green-200 text-[10px]">
              {loggedIn
                ? `Signed in · ${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan · All features available`
                : "Tours · Registration · Step-by-step guides · Plan info"}
            </p>
          </div>
          <button onClick={() => setMsgs([WELCOME])}
            title="Reset conversation"
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-all text-xs">
            ↺
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-gray-50 scrollbar-hide">
          {msgs.map(msg => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "gap-2"}`}>

              {msg.role === "bot" && (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-600 to-emerald-500
                  flex items-center justify-center text-white text-xs font-bold shrink-0 mt-1 shadow-sm">
                  🌾
                </div>
              )}

              <div className={msg.role === "user"
                ? "max-w-[80%] bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl rounded-tr-sm px-4 py-2.5 shadow-sm"
                : "flex-1 max-w-[92%]"}>

                {/* User bubble */}
                {msg.role === "user" && <p className="text-sm">{msg.card.text}</p>}

                {/* Bot: plain text / welcome */}
                {msg.role === "bot" && (msg.card.type === "text" || msg.card.type === "welcome") && (
                  <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm shadow-sm px-4 py-3">
                    {msg.card.text && renderText(msg.card.text)}
                    {msg.card.links && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {msg.card.links.map(l => (
                          <Link key={l.href} href={l.href}
                            className="text-[11px] font-bold px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all active:scale-95 shadow-sm hover:-translate-y-0.5">
                            {l.label} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Bot: registration form */}
                {msg.role === "bot" && msg.card.type === "register" && (
                  <div>
                    {msg.card.text && (
                      <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm shadow-sm px-4 py-3 mb-1">
                        <p className="text-sm text-gray-800">{msg.card.text}</p>
                      </div>
                    )}
                    <RegisterCard />
                  </div>
                )}

                {/* Bot: tour */}
                {msg.role === "bot" && msg.card.type === "tour" && msg.card.tourTitle && TOURS[msg.card.tourTitle] && (
                  <div>
                    {msg.card.text && (
                      <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm shadow-sm px-4 py-3 mb-1">
                        <p className="text-sm text-gray-800">{msg.card.text}</p>
                      </div>
                    )}
                    <TourCard title={msg.card.tourTitle.charAt(0).toUpperCase() + msg.card.tourTitle.slice(1)} steps={TOURS[msg.card.tourTitle]} />
                  </div>
                )}

                {/* Bot: step guide */}
                {msg.role === "bot" && msg.card.type === "service-guide" && msg.card.guideTitle && GUIDES[msg.card.guideTitle] && (
                  <div>
                    {msg.card.text && (
                      <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm shadow-sm px-4 py-3 mb-1">
                        <p className="text-sm text-gray-800">{msg.card.text}</p>
                      </div>
                    )}
                    <GuideCard {...GUIDES[msg.card.guideTitle]} />
                  </div>
                )}

                {/* Bot: pricing */}
                {msg.role === "bot" && msg.card.type === "pricing" && (
                  <div>
                    {msg.card.text && (
                      <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm shadow-sm px-4 py-3 mb-1">
                        <p className="text-sm text-gray-800">{msg.card.text}</p>
                      </div>
                    )}
                    <PricingCard />
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div className="flex gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-600 to-emerald-500
                flex items-center justify-center text-white text-xs shrink-0 mt-1 shadow-sm">🌾</div>
              <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm shadow-sm px-4 py-3.5 flex gap-1.5">
                {[0, 150, 300].map(d => (
                  <div key={d} className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay:`${d}ms` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick replies */}
        <div className="border-t border-gray-100 px-3 py-2 bg-white flex gap-1.5 overflow-x-auto shrink-0 scrollbar-hide">
          {quickReplies.map(q => (
            <button key={q} onClick={() => send(q)}
              className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-gray-100 text-gray-700
                hover:bg-green-600 hover:text-white transition-all whitespace-nowrap active:scale-95 shrink-0 hover:-translate-y-0.5">
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={e => { e.preventDefault(); send(input); }}
          className="flex items-center gap-2 px-3 py-3 bg-white border-t border-gray-100 shrink-0">
          <input value={input} onChange={e => setInput(e.target.value)}
            placeholder="Ask anything — tours, guides, rentals, pricing…"
            className="flex-1 px-4 py-2.5 bg-gray-100 rounded-xl text-sm text-gray-800 placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-green-400 focus:bg-white transition-all" />
          <button type="submit" disabled={!input.trim()}
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all
              ${input.trim() ? "bg-green-600 hover:bg-green-700 shadow-md active:scale-95" : "bg-gray-200"}`}>
            <svg className={`w-4 h-4 ${input.trim() ? "text-white" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>

      {/* ── Sidebar ── */}
      <div className="space-y-4">

        {/* What I can help with */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <h3 className="font-extrabold text-gray-800 mb-3 text-sm flex items-center gap-2">
            💡 What I Can Help With
          </h3>
          <div className="space-y-0.5">
            {SIDEBAR_ITEMS.map(([icon, label, q]) => (
              <button key={label} onClick={() => send(q)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left
                  hover:bg-green-50 hover:border-green-200 border border-transparent
                  transition-all duration-150 group active:scale-95">
                <span className="text-base group-hover:scale-110 transition-transform">{icon}</span>
                <span className="text-sm font-semibold text-gray-700 group-hover:text-green-700 transition-colors flex-1">{label}</span>
                <span className="text-gray-300 group-hover:text-green-500 transition-colors text-xs">→</span>
              </button>
            ))}
          </div>
        </div>

        {/* Auth / Plan status card */}
        {loggedIn ? (
          <div className={`rounded-2xl border p-4 ${plan === "free" ? "bg-amber-50 border-amber-200" : "bg-green-50 border-green-200"}`}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-600 to-emerald-500 flex items-center justify-center text-white font-extrabold text-xs shadow-sm">
                {(profile.name || "U").slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-gray-800 truncate">{profile.name || profile.email || "Farmer"}</p>
                <p className={`text-[10px] font-bold uppercase tracking-wide ${plan==="free"?"text-amber-600":"text-green-600"}`}>
                  {plan} Plan
                </p>
              </div>
            </div>

            {plan === "free" ? (
              <>
                <p className="text-xs text-amber-700 mb-3 leading-relaxed">
                  Free plan: 5 invoices/month · 5 schedule tasks · Rental browsing. Upgrade to unlock everything.
                </p>
                <div className="space-y-2">
                  <Link href="/premium"
                    className="flex items-center justify-center gap-1 w-full py-2 bg-green-600 text-white rounded-xl text-xs font-bold hover:bg-green-700 transition-all active:scale-95 hover:-translate-y-0.5 shadow-sm">
                    ⭐ Upgrade to Premium
                  </Link>
                  <Link href="/account"
                    className="flex items-center justify-center gap-1 w-full py-2 border border-gray-200 text-gray-700 rounded-xl text-xs font-bold hover:border-green-300 hover:text-green-700 transition-all active:scale-95">
                    👤 My Account
                  </Link>
                </div>
              </>
            ) : (
              <>
                <p className="text-xs text-green-700 mb-3">✅ Full access — all features unlocked.</p>
                <Link href="/account"
                  className="flex items-center justify-center w-full py-2 bg-green-600 text-white rounded-xl text-xs font-bold hover:bg-green-700 transition-all active:scale-95 shadow-sm hover:-translate-y-0.5">
                  👤 My Account
                </Link>
              </>
            )}
          </div>
        ) : (
          <div className="bg-gradient-to-br from-green-700 to-emerald-600 rounded-2xl p-4 text-white">
            <p className="text-xs font-extrabold uppercase tracking-wide text-green-300 mb-1">Not signed in</p>
            <p className="text-sm font-bold text-white mb-1">Create a free ISA account</p>
            <p className="text-xs text-green-200 mb-4 leading-relaxed">
              Access your farm dashboard, AI advisor, equipment rentals, invoicing, and scheduling — free to start.
            </p>
            <div className="space-y-2">
              <Link href="/signup"
                className="flex items-center justify-center w-full py-2.5 bg-white text-green-700 rounded-xl text-xs font-extrabold hover:bg-green-50 transition-all active:scale-95 shadow-md hover:-translate-y-0.5">
                🌱 Create Free Account
              </Link>
              <Link href="/login"
                className="flex items-center justify-center w-full py-2 border border-white/30 text-white rounded-xl text-xs font-bold hover:bg-white/10 transition-all active:scale-95">
                Log In
              </Link>
            </div>
          </div>
        )}

        {/* Quick links */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Quick Access</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { emoji:"🚜", label:"Rent Equipment", href:"/marketplace/rentals" },
              { emoji:"🛒", label:"Marketplace",    href:"/marketplace" },
              { emoji:"🤖", label:"AI Advisor",     href:"/ai-advisor" },
              { emoji:"📅", label:"Schedule",       href:"/schedule" },
              { emoji:"📄", label:"Invoice",        href:"/invoice" },
              { emoji:"💰", label:"Pricing",        href:"/premium" },
            ].map(a => (
              <Link key={a.href} href={a.href}
                className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-xl text-xs font-semibold text-gray-700
                  hover:bg-green-50 hover:text-green-700 hover:border-green-200 border border-transparent
                  transition-all group hover:-translate-y-0.5">
                <span className="group-hover:scale-110 transition-transform">{a.emoji}</span>
                {a.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
