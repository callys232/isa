// Centralised mock data for all account dashboard tabs

// ── Overview ─────────────────────────────────────────────────────────
export interface ActivityItem {
  emoji: string;
  text: string;
  time: string;
  type: "rental"|"purchase"|"invoice"|"video"|"schedule"|"alert";
  href: string;
}
export const mockActivityFeed: ActivityItem[] = [
  { emoji:"🚜", text:"Rented John Deere Tractor — 3 days",          time:"2h ago",  type:"rental",   href:"/account?tab=rentals" },
  { emoji:"🛒", text:"Purchased NPK Fertilizer 50kg × 20 bags",     time:"1d ago",  type:"purchase", href:"/account?tab=purchases" },
  { emoji:"📄", text:"Invoice #ISA-2026-0047 sent to Alhaji Garba",  time:"1d ago",  type:"invoice",  href:"/account?tab=invoices" },
  { emoji:"🎬", text:"Video uploaded: 'Tomato farming in Kano'",    time:"3d ago",  type:"video",    href:"/account?tab=videos" },
  { emoji:"📅", text:"Task completed: Apply NPK to Field A",         time:"3d ago",  type:"schedule", href:"/account?tab=schedule" },
  { emoji:"🔔", text:"Equipment rental due in 1 day — Sprayer",     time:"5d ago",  type:"alert",    href:"/account?tab=rentals" },
];

// ── Purchases ────────────────────────────────────────────────────────
export interface Purchase {
  id: string;
  emoji: string;
  title: string;
  seller: string;
  amount: number;
  date: string;
  status: "delivered"|"in-transit"|"pending"|"cancelled";
  category: string;
}
export const mockPurchases: Purchase[] = [
  { id:"PUR-001", emoji:"🧪", title:"NPK 20-10-10 Fertilizer — 50kg × 20", seller:"Tunde Adeyemi",   amount:640000,  date:"2026-05-15", status:"delivered",  category:"fertilizer" },
  { id:"PUR-002", emoji:"🌱", title:"IITA Certified Maize Seeds × 10",      seller:"Emeka Nwosu",     amount:85000,   date:"2026-05-10", status:"delivered",  category:"seeds" },
  { id:"PUR-003", emoji:"💧", title:"Drip Irrigation Kit — 1 Acre",         seller:"FarmGear Nigeria", amount:185000,  date:"2026-05-05", status:"in-transit", category:"equipment" },
  { id:"PUR-004", emoji:"🍅", title:"Fresh Roma Tomatoes — 10 bags",        seller:"Emeka Nwosu",     amount:180000,  date:"2026-04-28", status:"delivered",  category:"crops" },
  { id:"PUR-005", emoji:"🐥", title:"Day-Old Broiler Chicks — 200 units",   seller:"Ngozi Eze",       amount:150000,  date:"2026-04-20", status:"delivered",  category:"livestock" },
  { id:"PUR-006", emoji:"🔧", title:"Honda 20L Motorized Sprayer",          seller:"FarmGear Nigeria", amount:68000,   date:"2026-04-10", status:"delivered",  category:"equipment" },
  { id:"PUR-007", emoji:"🌿", title:"Organic Compost — 25kg × 30 bags",     seller:"Chukwudi Obi",    amount:255000,  date:"2026-03-25", status:"delivered",  category:"fertilizer" },
];

// ── Invoices ─────────────────────────────────────────────────────────
export interface Invoice {
  id: string;
  client: string;
  amount: number;
  status: "paid"|"pending"|"overdue"|"draft";
  due: string;
  issued: string;
  items: number;
}
export const mockInvoices: Invoice[] = [
  { id:"ISA-2026-0047", client:"Alhaji Garba Musa",  amount:195750,  status:"paid",    due:"2026-05-10", issued:"2026-04-25", items:3 },
  { id:"ISA-2026-0046", client:"Green Valley Coop",  amount:480000,  status:"pending", due:"2026-05-25", issued:"2026-05-05", items:5 },
  { id:"ISA-2026-0045", client:"Bisi Adesanya",      amount:68000,   status:"paid",    due:"2026-04-30", issued:"2026-04-15", items:1 },
  { id:"ISA-2026-0044", client:"Zenith Feeds Ltd",   amount:1250000, status:"overdue", due:"2026-04-20", issued:"2026-04-01", items:8 },
  { id:"ISA-2026-0043", client:"Amaka Okafor",       amount:125000,  status:"paid",    due:"2026-04-10", issued:"2026-03-25", items:2 },
  { id:"ISA-2026-0042", client:"North-West Farmers", amount:320000,  status:"draft",   due:"—",          issued:"2026-05-18", items:4 },
];

// ── Videos ───────────────────────────────────────────────────────────
export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: number;
  likes: number;
  status: "published"|"draft"|"processing";
  date: string;
  category: string;
}
export const mockVideos: Video[] = [
  { id:"v1", title:"How to Grow Tomatoes in Dry Season — Kano Method", thumbnail:"🍅", duration:"12:34", views:4820, likes:312, status:"published", date:"2026-05-10", category:"Crop Guide" },
  { id:"v2", title:"Drip Irrigation Setup for 1 Acre — Full Tutorial",  thumbnail:"💧", duration:"18:20", views:2100, likes:198, status:"published", date:"2026-04-28", category:"Irrigation" },
  { id:"v3", title:"NPK Fertilizer Application — Timing & Dosage",      thumbnail:"🧪", duration:"9:45",  views:3350, likes:245, status:"published", date:"2026-04-15", category:"Fertilizer" },
  { id:"v4", title:"Fall Armyworm Detection & Treatment Guide",          thumbnail:"🐛", duration:"14:10", views:1200, likes:87,  status:"published", date:"2026-03-30", category:"Pest Control" },
  { id:"v5", title:"Cassava Harvesting & Post-Harvest Tips [DRAFT]",    thumbnail:"🥔", duration:"—",     views:0,    likes:0,   status:"draft",     date:"2026-05-18", category:"Crop Guide" },
  { id:"v6", title:"Soil Testing at Home — 3 Simple Methods [DRAFT]",   thumbnail:"🌱", duration:"—",     views:0,    likes:0,   status:"draft",     date:"2026-05-20", category:"Soil" },
];

// ── Rentals ──────────────────────────────────────────────────────────
export interface AccountRental {
  id: string;
  emoji: string;
  name: string;
  provider: string;
  start: string;
  end: string;
  days: string;
  paid: number;
  deposit: number;
  status: "active"|"pending"|"completed"|"cancelled";
  reviewLeft: boolean;
}
export const mockAccountRentals: AccountRental[] = [
  { id:"RNT-001", emoji:"🚜", name:"John Deere 4WD Tractor 75HP", provider:"AgroMech Services", start:"2026-05-20", end:"2026-05-22", days:"3 days", paid:255000, deposit:200000, status:"active",    reviewLeft:false },
  { id:"RNT-002", emoji:"🛸", name:"Agricultural Drone 10L",       provider:"TechFarm Solutions",start:"2026-05-15", end:"2026-05-15", days:"1 day",  paid:45000,  deposit:100000, status:"completed", reviewLeft:false },
  { id:"RNT-003", emoji:"💦", name:"Honda 20L Motorized Sprayer",  provider:"FarmGear Nigeria",  start:"2026-05-10", end:"2026-05-12", days:"3 days", paid:24000,  deposit:20000,  status:"completed", reviewLeft:true },
  { id:"RNT-004", emoji:"🚛", name:"5-Tonne Open-Bed Truck",       provider:"AgroHaul Logistics",start:"2026-04-28", end:"2026-04-28", days:"1 day",  paid:55000,  deposit:100000, status:"completed", reviewLeft:true },
  { id:"RNT-005", emoji:"💧", name:"Drip Irrigation Kit 1 Acre",   provider:"FarmGear Nigeria",  start:"2026-06-01", end:"2026-06-14", days:"14 days",paid:168000, deposit:40000,  status:"pending",   reviewLeft:false },
];

// ── Schedule tasks ────────────────────────────────────────────────────
export interface AccountTask {
  id: number;
  title: string;
  category: string;
  priority: "Critical"|"High"|"Medium"|"Low";
  status: "Pending"|"In Progress"|"Done";
  date: string;
  farm: string;
}
export const mockAccountTasks: AccountTask[] = [
  { id:1, title:"Apply NPK to Maize Field A",   category:"Fertilizing",  priority:"High",     status:"Pending",     date:"2026-05-22", farm:"Farm A" },
  { id:2, title:"Irrigate cassava rows 4–12",   category:"Irrigation",   priority:"Critical", status:"In Progress", date:"2026-05-21", farm:"Farm B" },
  { id:3, title:"Inspect tomatoes for blight",  category:"Pest Control", priority:"High",     status:"Pending",     date:"2026-05-23", farm:"Greenhouse" },
  { id:4, title:"Transplant pepper seedlings",  category:"Planting",     priority:"Medium",   status:"Pending",     date:"2026-05-24", farm:"Farm C" },
  { id:5, title:"Harvest mature yam — Section B",category:"Harvesting", priority:"High",     status:"Pending",     date:"2026-05-26", farm:"Farm A" },
  { id:6, title:"Spray herbicide on cassava",   category:"Pest Control", priority:"Medium",   status:"In Progress", date:"2026-05-20", farm:"Farm B" },
  { id:7, title:"Record sensor readings",        category:"Monitoring",   priority:"Low",      status:"Done",        date:"2026-05-19", farm:"All" },
];

// ── Analytics ────────────────────────────────────────────────────────
export interface MonthlySpend { month: string; spend: number; rentals: number; purchases: number }
export const mockMonthlySpend: MonthlySpend[] = [
  { month:"Nov", spend:120000, rentals:1, purchases:2 },
  { month:"Dec", spend:85000,  rentals:0, purchases:3 },
  { month:"Jan", spend:340000, rentals:2, purchases:4 },
  { month:"Feb", spend:195000, rentals:1, purchases:3 },
  { month:"Mar", spend:580000, rentals:3, purchases:6 },
  { month:"Apr", spend:420000, rentals:2, purchases:5 },
  { month:"May", spend:874000, rentals:4, purchases:7 },
];

export interface CropPerf { crop: string; emoji: string; planted: string; expected: string; revenue: string; health: number }
export const mockCropPerformance: CropPerf[] = [
  { crop:"Tomatoes", emoji:"🍅", planted:"2 ha", expected:"36 t",  revenue:"₦648,000",  health:88 },
  { crop:"Maize",    emoji:"🌽", planted:"5 ha", expected:"22 t",  revenue:"₦924,000",  health:92 },
  { crop:"Pepper",   emoji:"🌶️", planted:"1 ha", expected:"8 t",   revenue:"₦480,000",  health:74 },
  { crop:"Cassava",  emoji:"🥔", planted:"3 ha", expected:"66 t",  revenue:"₦594,000",  health:85 },
];
