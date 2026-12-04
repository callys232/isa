import { AwarenessArticle } from "@/src/types/awareness";

// ── Channel stats ─────────────────────────────────────────────────
export const CHANNEL_STATS = {
  name:         "ISA FarmTV",
  handle:       "@ISAFarmTV",
  subscribers:  "84.2K",
  totalViews:   "12.4M",
  totalVideos:  247,
  joinedYear:   2021,
  youtubeUrl:   "https://youtube.com/@ISAFarmTV",
  tiktokUrl:    "https://tiktok.com/@ISAFarmTV",
  facebookUrl:  "https://facebook.com/ISAFarmTV",
  latestUpload: "2 hours ago",
  description:  "Africa's leading agricultural content channel. Practical farming guides, market intelligence, success stories, farm comedy, and real-time agro news — for every type of farmer.",
};

// ── Video types ───────────────────────────────────────────────────
export type VideoCategory =
  | "All" | "Crop Guides" | "Pest & Disease" | "Market Intelligence"
  | "Equipment & Tech" | "Success Stories" | "Comedy & Entertainment"
  | "Live Q&A" | "Farm Business" | "AgTech & Innovation" | "News";

export type VideoPlatform = "YouTube" | "TikTok" | "Facebook";

export interface AwarenessVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  youtubeId?: string;
  youtubeUrl: string;
  tiktokUrl?: string;
  facebookUrl?: string;
  platform: VideoPlatform;
  category: VideoCategory;
  duration: string;
  views: string;
  likes: string;
  comments: number;
  postedAt: string;
  daysAgo: number;
  featured: boolean;
  sponsored: boolean;
  sponsoredBy?: string;
  series?: string;
  tags: string[];
  affiliateProducts?: { name: string; href: string }[];
}

export const mockVideos: AwarenessVideo[] = [
  // ── Crop Guides ──────────────────────────────────────────────
  {
    id:"v01", title:"How to Space Maize for Maximum Yield — IITA Method",
    description:"The correct plant spacing determines your yield more than almost anything else. We demonstrate 75cm × 25cm spacing on a 5-hectare farm in Oyo State, achieving 6.8 tonnes/ha.",
    thumbnail:"🌽", youtubeId:"dQw4w9WgXcQ",
    youtubeUrl:"https://youtube.com/watch?v=dQw4w9WgXcQ",
    platform:"YouTube", category:"Crop Guides",
    duration:"14:32", views:"284K", likes:"18.4K", comments:1240,
    postedAt:"2026-05-10", daysAgo:10, featured:true, sponsored:false,
    series:"Maize Masterclass",
    tags:["maize","spacing","IITA","yield"],
    affiliateProducts:[{ name:"IITA Maize Seeds", href:"/marketplace" }],
  },
  {
    id:"v02", title:"Dry Season Tomato Farming — Nursery to ₦2M Profit",
    description:"Amaka invested ₦480K and sold for ₦2.3M — 4.8× ROI in 16 weeks. Full breakdown of inputs, labour, irrigation, and marketing strategy.",
    thumbnail:"🍅", youtubeId:"abc123",
    youtubeUrl:"https://youtube.com/watch?v=abc123",
    platform:"YouTube", category:"Success Stories",
    duration:"22:15", views:"521K", likes:"41.2K", comments:3820,
    postedAt:"2026-04-28", daysAgo:22, featured:false, sponsored:false,
    tags:["tomato","dry season","profit","success"],
    affiliateProducts:[{ name:"Drip Irrigation Kit", href:"/marketplace/rentals" }],
  },
  {
    id:"v03", title:"Fall Armyworm Alert — Identify & Eliminate in 48 Hours",
    description:"FAW can destroy an entire maize field in under a week. This guide shows you how to spot early signs, apply emergency treatment, and prevent re-infestation.",
    thumbnail:"🐛", youtubeId:"def456",
    youtubeUrl:"https://youtube.com/watch?v=def456",
    platform:"YouTube", category:"Pest & Disease",
    duration:"09:47", views:"892K", likes:"67.3K", comments:5610,
    postedAt:"2026-05-01", daysAgo:19, featured:false, sponsored:true, sponsoredBy:"AgroShield Nigeria",
    tags:["fall armyworm","pest control","emergency"],
  },
  // ── Comedy & Entertainment ────────────────────────────────────
  {
    id:"v04", title:"When Your Tractor Breaks Down at Harvest Time 😂 — Real Farm Stories",
    description:"A compilation of the funniest, most relatable farming mishaps sent in by our community — from rogue chickens to irrigation disasters. Submit your story below!",
    thumbnail:"😂", youtubeId:"comedy01",
    youtubeUrl:"https://youtube.com/watch?v=comedy01",
    tiktokUrl:"https://tiktok.com/@ISAFarmTV/video/comedy01",
    platform:"TikTok", category:"Comedy & Entertainment",
    duration:"06:12", views:"1.4M", likes:"118K", comments:8940,
    postedAt:"2026-05-12", daysAgo:8, featured:false, sponsored:false,
    series:"Real Farm Stories",
    tags:["comedy","farming fails","funny","community"],
  },
  {
    id:"v05", title:"Day in the Life of a Nigerian Goat Farmer 🐐 — 5 AM to 8 PM",
    description:"We spent a full day with Ibrahim, a Boer-Sahelian goat farmer in Borno. Wake-up at 5am, feeding, health checks, sales, and everything in between. Unfiltered farm life.",
    thumbnail:"🐐", youtubeId:"dayinlife01",
    youtubeUrl:"https://youtube.com/watch?v=dayinlife01",
    platform:"YouTube", category:"Comedy & Entertainment",
    duration:"31:40", views:"678K", likes:"54.1K", comments:6230,
    postedAt:"2026-04-20", daysAgo:30, featured:false, sponsored:false,
    series:"Day in the Life",
    tags:["day in life","goat farming","Borno","farm vlog"],
  },
  // ── Market Intelligence ───────────────────────────────────────
  {
    id:"v06", title:"When to Sell Your Tomatoes for Maximum Price — 2026 Data",
    description:"Tomato prices swing 300% between peak and low season. We analyse 5 years of Mile 12, Bodija, and Dawanau data to show you the exact weeks to sell.",
    thumbnail:"📈", youtubeId:"market01",
    youtubeUrl:"https://youtube.com/watch?v=market01",
    platform:"YouTube", category:"Market Intelligence",
    duration:"17:03", views:"413K", likes:"29.8K", comments:2190,
    postedAt:"2026-04-15", daysAgo:35, featured:true, sponsored:false,
    series:"Market Mastery",
    tags:["market","tomato prices","selling strategy","profit"],
    affiliateProducts:[{ name:"Cold Room Rental", href:"/marketplace/rentals" }],
  },
  {
    id:"v07", title:"Groundnut Market Report — Zamfara Prices Hit 3-Year High",
    description:"Breaking market report from Gusau: groundnut prices have hit ₦450K/tonne. We interview 3 traders on what's driving the spike and how long it's expected to last.",
    thumbnail:"🥜", youtubeId:"market02",
    youtubeUrl:"https://youtube.com/watch?v=market02",
    platform:"Facebook", category:"Market Intelligence",
    duration:"08:44", views:"185K", likes:"13.2K", comments:980,
    postedAt:"2026-05-08", daysAgo:12, featured:false, sponsored:false,
    tags:["groundnut","market report","Zamfara","prices"],
  },
  // ── Equipment & Tech ──────────────────────────────────────────
  {
    id:"v08", title:"Agricultural Drone vs Knapsack Sprayer — Honest Comparison",
    description:"We rented an agricultural drone for one day on a 15-acre farm. Cost: ₦45K. Knapsack: ₦3K/day × 5 workers × 4 days = ₦60K. Plus 90% less chemical waste. Full breakdown.",
    thumbnail:"🛸", youtubeId:"drone01",
    youtubeUrl:"https://youtube.com/watch?v=drone01",
    platform:"YouTube", category:"Equipment & Tech",
    duration:"16:14", views:"289K", likes:"19.3K", comments:1560,
    postedAt:"2026-04-10", daysAgo:40, featured:false, sponsored:false,
    tags:["drone","spraying","AgTech","comparison"],
    affiliateProducts:[{ name:"Rent Agricultural Drone", href:"/marketplace/rentals" }],
  },
  {
    id:"v09", title:"John Deere vs Japanese Power Tiller — Which is Right for Your Farm?",
    description:"Side-by-side comparison on a 3-hectare farm. Fuel consumption, output per hour, maintenance cost, and total cost per hectare — all the numbers you need.",
    thumbnail:"🚜", youtubeId:"tractor01",
    youtubeUrl:"https://youtube.com/watch?v=tractor01",
    platform:"YouTube", category:"Equipment & Tech",
    duration:"25:48", views:"347K", likes:"22.1K", comments:1840,
    postedAt:"2026-04-20", daysAgo:30, featured:false, sponsored:true, sponsoredBy:"AgroMech Services",
    tags:["tractor","power tiller","equipment","comparison"],
    affiliateProducts:[{ name:"Rent a Tractor", href:"/marketplace/rentals" }],
  },
  // ── Live Q&A ──────────────────────────────────────────────────
  {
    id:"v10", title:"Live Q&A: Cassava Varieties, Export Standards & Disease (Replay)",
    description:"Full replay of our monthly live with Dr. Okafor from NRCRI. Questions from 2,800 farmers across West Africa on cassava variety selection, export grading, and disease resistance.",
    thumbnail:"🥔", youtubeId:"live01",
    youtubeUrl:"https://youtube.com/watch?v=live01",
    platform:"YouTube", category:"Live Q&A",
    duration:"1:24:38", views:"156K", likes:"11.4K", comments:3820,
    postedAt:"2026-04-05", daysAgo:45, featured:false, sponsored:false,
    series:"Monthly Live Q&A",
    tags:["cassava","live Q&A","export","varieties"],
  },
  // ── Farm Business ─────────────────────────────────────────────
  {
    id:"v11", title:"How This Farmer Made ₦4.2M from 1 Hectare of Pepper",
    description:"Emeka Nwosu from Enugu turned 1 hectare of Scotch Bonnet pepper into ₦4.2M. Full breakdown of his inputs, irrigation strategy, and how he found buyers before harvest.",
    thumbnail:"🌶️", youtubeId:"biz01",
    youtubeUrl:"https://youtube.com/watch?v=biz01",
    platform:"YouTube", category:"Success Stories",
    duration:"19:45", views:"634K", likes:"52.9K", comments:4130,
    postedAt:"2026-03-30", daysAgo:51, featured:false, sponsored:false,
    tags:["pepper","success","profit","Enugu"],
  },
  {
    id:"v12", title:"Register Your Farm Business in Nigeria — 2026 Step-by-Step",
    description:"CAC registration simplified for agricultural businesses. Business name, limited liability, or cooperative — we walk through costs, documents, and the online process.",
    thumbnail:"📋", youtubeId:"biz02",
    youtubeUrl:"https://youtube.com/watch?v=biz02",
    platform:"YouTube", category:"Farm Business",
    duration:"13:50", views:"224K", likes:"15.8K", comments:1140,
    postedAt:"2026-04-25", daysAgo:25, featured:false, sponsored:false,
    tags:["farm business","CAC registration","legal","Nigeria"],
  },
  // ── AgTech & Innovation ───────────────────────────────────────
  {
    id:"v13", title:"ISA AI Detected My Plant Disease in 3 Seconds — Testing It Live",
    description:"We uploaded photos of infected tomato, maize, and pepper plants to the ISA AI Pest Detector. Watched it diagnose each one in real time. Results were surprisingly accurate.",
    thumbnail:"🤖", youtubeId:"aitest01",
    youtubeUrl:"https://youtube.com/watch?v=aitest01",
    tiktokUrl:"https://tiktok.com/@ISAFarmTV/video/aitest01",
    platform:"TikTok", category:"AgTech & Innovation",
    duration:"05:18", views:"892K", likes:"76.4K", comments:5210,
    postedAt:"2026-05-15", daysAgo:5, featured:false, sponsored:false,
    tags:["AI","pest detection","ISA platform","technology"],
    affiliateProducts:[{ name:"Try AI Pest Detector", href:"/ai-advisor" }],
  },
  // ── News ──────────────────────────────────────────────────────
  {
    id:"v14", title:"Breaking: CBN Agricultural Loan Limit Raised to ₦50M — Full Update",
    description:"The Central Bank has expanded ACGSF coverage to include smallholder cooperatives and processors. We break down eligibility, new collateral rules, and how to apply.",
    thumbnail:"📺", youtubeId:"news01",
    youtubeUrl:"https://youtube.com/watch?v=news01",
    platform:"YouTube", category:"News",
    duration:"12:06", views:"318K", likes:"24.7K", comments:2840,
    postedAt:"2026-05-16", daysAgo:4, featured:false, sponsored:false,
    tags:["CBN","agricultural loan","news","policy"],
  },
  {
    id:"v15", title:"Funny Farming Fails of the Week 😂 — Community Clips #18",
    description:"Your funniest farm moments from this week. Goats escaping, irrigation pipes exploding, and a rooster that thinks it's a guard dog. Send your clips to be featured!",
    thumbnail:"🐓", youtubeId:"comedy02",
    youtubeUrl:"https://youtube.com/watch?v=comedy02",
    tiktokUrl:"https://tiktok.com/@ISAFarmTV/video/comedy02",
    platform:"TikTok", category:"Comedy & Entertainment",
    duration:"07:55", views:"2.1M", likes:"192K", comments:14200,
    postedAt:"2026-05-17", daysAgo:3, featured:false, sponsored:false,
    series:"Weekly Fails",
    tags:["comedy","funny","community clips","farming fails"],
  },
  {
    id:"v16", title:"Drip Irrigation Setup — Full 1 Acre Installation (Time-Lapse)",
    description:"6-hour drip irrigation installation condensed into 30 minutes. Mainline layout, drip tape, filter, and system flush. Watch before renting your own kit.",
    thumbnail:"💧", youtubeId:"irrig01",
    youtubeUrl:"https://youtube.com/watch?v=irrig01",
    platform:"YouTube", category:"Equipment & Tech",
    duration:"28:20", views:"379K", likes:"28.6K", comments:2340,
    postedAt:"2026-03-15", daysAgo:66, featured:false, sponsored:true, sponsoredBy:"FarmGear Nigeria",
    tags:["drip irrigation","installation","water saving","vegetable"],
    affiliateProducts:[{ name:"Drip Irrigation Kit", href:"/marketplace/rentals" }],
  },
];

// ── Upcoming live sessions ────────────────────────────────────────
export interface LiveSession {
  id: string;
  title: string;
  expert: string;
  expertTitle: string;
  date: string;
  time: string;
  topic: string;
  emoji: string;
  registrations: number;
  youtubeUrl: string;
}

export const mockLiveSessions: LiveSession[] = [
  {
    id:"l1", title:"Maize Planting Season 2026 — Expert Panel",
    expert:"Dr. Bello Hassan", expertTitle:"Senior Agronomist, IAR Zaria",
    date:"2026-05-28", time:"7:00 PM WAT",
    topic:"Optimal planting dates, hybrid seed selection, fertilizer timing, and pest scouting for the 2026 rainy season.",
    emoji:"🌽", registrations:2840,
    youtubeUrl:"https://youtube.com/@ISAFarmTV",
  },
  {
    id:"l2", title:"How to Get Agricultural Loans in 2026 — With Bank of Agriculture",
    expert:"Fatima Suleiman", expertTitle:"Agri-Finance Specialist, BOA",
    date:"2026-06-05", time:"6:00 PM WAT",
    topic:"Step-by-step guide to BOA, ADB, and CBN AGSMEIS loans. Documentation, eligibility, and repayment tips.",
    emoji:"🏦", registrations:4120,
    youtubeUrl:"https://youtube.com/@ISAFarmTV",
  },
  {
    id:"l3", title:"Farm Comedy Open Mic — Submit Your Story Live",
    expert:"ISA Community", expertTitle:"Hosted by ISA FarmTV",
    date:"2026-06-12", time:"8:00 PM WAT",
    topic:"Our first live comedy night for farmers. Share your funniest farm story live on air. Cash prizes for the top 3!",
    emoji:"😂", registrations:6810,
    youtubeUrl:"https://youtube.com/@ISAFarmTV",
  },
];

// ── Articles ──────────────────────────────────────────────────────
export const mockAwarenessArticles: AwarenessArticle[] = [
  {
    id:"a01", title:"Nigeria's Maize Farmers Face Record Losses from Fall Armyworm",
    description:"FAW has now been confirmed in 28 of 36 states. Extension experts warn late-season infestations could cut national maize output by up to 18% in 2026.",
    excerpt:"FAW confirmed in 28 states — maize output at risk as farmers race to treat before tasselling.",
    url:"https://example.com/faw-nigeria-2026",
    imageUrl:"", source:"AgriNews Nigeria", publishedAt:"2026-05-18T09:00:00Z",
    author:"Oluwaseun Adeyemi", category:"Pest & Disease", postedAt:"2026-05-18",
  },
  {
    id:"a02", title:"CBN Raises Agricultural Credit Guarantee Limit to ₦50M",
    description:"The CBN has expanded ACGSF coverage to include smallholder cooperatives and processors. Here's how to apply and what collateral is now accepted.",
    excerpt:"Agricultural credit ceiling raised — cooperatives and processors now eligible for guaranteed loans up to ₦50M.",
    url:"https://example.com/cbn-acgsf-2026",
    imageUrl:"", source:"Farm Finance Today", publishedAt:"2026-05-15T11:30:00Z",
    author:"Chidinma Okonkwo", category:"Farm Business", postedAt:"2026-05-15",
  },
  {
    id:"a03", title:"Drip Irrigation Cuts Water Use by 60% on Northern Nigeria Farms",
    description:"A 3-year study across Kano, Kaduna, and Katsina shows drip-irrigated farms using 60% less water with 35% higher yields versus flood irrigation.",
    excerpt:"Study confirms 60% water saving and 35% yield improvement across northern vegetable farms.",
    url:"https://example.com/drip-study",
    imageUrl:"", source:"Agro Research Africa", publishedAt:"2026-05-12T08:00:00Z",
    author:"Dr. Ibrahim Musa", category:"Technology", postedAt:"2026-05-12",
  },
  {
    id:"a04", title:"Cassava Export Earnings Jump 42% as Processors Tap EU and Asian Markets",
    description:"Nigeria's cassava chip and starch exports reached $780M in Q1 2026. NASC-certified processors commanding premium prices from buyers in Netherlands, Indonesia, and China.",
    excerpt:"Cassava export earnings surge — certified processors earning 42% more per tonne in global markets.",
    url:"https://example.com/cassava-exports-2026",
    imageUrl:"", source:"AgriExport Monitor", publishedAt:"2026-05-10T10:00:00Z",
    author:"Ngozi Eze", category:"Market Intelligence", postedAt:"2026-05-10",
  },
  {
    id:"a05", title:"Agricultural Drone Adoption Grows 210% in West Africa — Nigeria Leads",
    description:"Drone-based crop spraying grew 210% across West Africa in 2025–2026, with Nigeria accounting for 38% of total drone-hours. Rental models are making it accessible to smallholders.",
    excerpt:"Nigeria leads West Africa drone adoption — rental model puts precision spraying within reach.",
    url:"https://example.com/drone-adoption",
    imageUrl:"", source:"AgTech Africa", publishedAt:"2026-05-08T09:00:00Z",
    author:"Tunde Adeyemi", category:"AgTech", postedAt:"2026-05-08",
  },
  {
    id:"a06", title:"Onion Prices Hit 5-Year High — Farmers With Cold Storage Win Big",
    description:"Dry-season onion prices at Dawanau market reached ₦95,000/bag — the highest since 2021. Farmers with cold storage are now selling at 3× their production cost.",
    excerpt:"Onion hits ₦95K/bag — farmers with cold storage earning 3× production cost.",
    url:"https://example.com/onion-prices",
    imageUrl:"", source:"Market Watch Nigeria", publishedAt:"2026-05-05T14:00:00Z",
    author:"Amaka Eze", category:"Market Intelligence", postedAt:"2026-05-05",
  },
  {
    id:"a07", title:"IITA Releases 5 New Drought-Tolerant Maize Varieties",
    description:"The International Institute of Tropical Agriculture has released five new drought-tolerant hybrids showing 7–9 tonne/ha potential under good management.",
    excerpt:"5 new IITA drought-tolerant hybrids show 7–9t/ha yield — available through certified dealers now.",
    url:"https://example.com/iita-varieties",
    imageUrl:"", source:"IITA Research", publishedAt:"2026-05-03T08:00:00Z",
    author:"Dr. Bello Hassan", category:"Research", postedAt:"2026-05-03",
  },
  {
    id:"a08", title:"Cold Chain Investment Cuts Post-Harvest Tomato Losses by 78%",
    description:"A pilot cold chain program in Kano and Kaduna states reduced post-harvest tomato losses from 48% to just 10.5%. The program is being scaled nationally with World Bank support.",
    excerpt:"Cold chain pilot reduces tomato post-harvest losses from 48% to 10.5% — national scale-up announced.",
    url:"https://example.com/cold-chain",
    imageUrl:"", source:"Post-Harvest Nigeria", publishedAt:"2026-04-30T10:00:00Z",
    author:"Chukwudi Obi", category:"Post-Harvest", postedAt:"2026-04-30",
  },
];
