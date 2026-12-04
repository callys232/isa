export interface BillableTool {
  id: string;
  name: string;
  category: BillableCategoryId;
  points: number;
  description: string;
}

export type BillableCategoryId =
  | "ai_crop"
  | "iot_hardware"
  | "water_ponds"
  | "operations"
  | "finance_market"
  | "partner_api";

export interface BillableCategory {
  id: BillableCategoryId;
  label: string;
  emoji: string;
}

export const NAIRA_PER_POINT = 50;

export const BILLABLE_CATEGORIES: BillableCategory[] = [
  { id: "ai_crop",        label: "AI & Crop Intelligence", emoji: "🤖" },
  { id: "iot_hardware",   label: "IoT & Field Hardware",   emoji: "📡" },
  { id: "water_ponds",    label: "Water & Fish Ponds",     emoji: "🚰" },
  { id: "operations",     label: "Farm Operations",        emoji: "📅" },
  { id: "finance_market", label: "Marketplace & Finance",  emoji: "💳" },
  { id: "partner_api",    label: "Partner & API",          emoji: "🔌" },
];

export const BILLABLE_TOOLS: BillableTool[] = [
  // AI & Crop Intelligence
  { id: "plant-advisor",    category: "ai_crop", name: "AI Plant Advisor",            points: 35,  description: "Crop & variety recommendations matched to your state and season." },
  { id: "pest-detector",    category: "ai_crop", name: "Photo Pest & Disease Scan",   points: 35,  description: "Upload leaf or crop photos for instant diagnosis and treatment steps." },
  { id: "yield-predictor",  category: "ai_crop", name: "AI Yield Predictor",          points: 65,  description: "Model expected harvest tonnage and revenue before planting." },
  { id: "price-forecaster", category: "ai_crop", name: "Market Price Forecaster",     points: 65,  description: "30/60/90-day commodity price projections across Nigerian markets." },
  { id: "fertilizer-plan",  category: "ai_crop", name: "NPK & Fertilizer Planner",    points: 35,  description: "Dosage and timing schedule tailored to crop stage and soil." },
  { id: "farm-intel-report",category: "ai_crop", name: "Full Farm Intelligence Report",points: 65, description: "Combined crop ranking, pest risk, input budget & yield report." },

  // IoT & Field Hardware (rented + maintained by ISA)
  { id: "soil-texture-kit", category: "iot_hardware", name: "Soil & Texture Sensor Kit (1 mo)", points: 360, description: "Rented multi-depth soil moisture, pH & texture probe + Pro AI." },
  { id: "extra-soil-probe", category: "iot_hardware", name: "Extra Soil Sensor Zone (1 mo)",    points: 200, description: "Add another farm block or hectare zone to your telemetry." },
  { id: "farm-rover-patrol",category: "iot_hardware", name: "ISA Farm Rover Patrol (1 mo)",     points: 500, description: "Autonomous RGB/NDVI crop scouting and soil compaction checks." },
  { id: "lga-weather-alerts",category: "iot_hardware",name: "LGA SMS/WhatsApp Weather Alerts",  points: 20,  description: "Zero-hardware rainfall, dry-spell, and heatwave alerts." },

  // Water & Fish Ponds
  { id: "geepee-tank-ctrl", category: "water_ponds", name: "Geepee Tank & Pump Control (1 mo)", points: 220, description: "Ultrasonic tank level, borehole pump relay & dry-run protection." },
  { id: "irrigation-valve", category: "water_ponds", name: "Smart Irrigation Valve Node",        points: 120, description: "Automated drip/sprinkler zone valve switching from your phone." },
  { id: "fish-pond-monitor",category: "water_ponds", name: "Fish Pond Water Quality Monitor",   points: 240, description: "Dissolved oxygen, pH, ammonia & temp alerts for catfish/tilapia." },
  { id: "pond-flush-alerts",category: "water_ponds", name: "Pond Water-Change Alert Pack",      points: 35,  description: "Automated feeding & water-flush reminders based on pond load." },

  // Farm Operations
  { id: "farm-schedule",    category: "operations", name: "Farm Schedule & Crew Kanban",        points: 65,  description: "Plan planting, spraying, weeding & harvest tasks across crews." },
  { id: "tractor-priority", category: "operations", name: "Priority Equipment Booking Pass",    points: 35,  description: "Priority slot reservation for tractors, harvesters & drones." },
  { id: "harvest-logger",   category: "operations", name: "Harvest & Yield Weight Tracker",     points: 35,  description: "Log batch weights, grades, and field-by-field output." },
  { id: "agro-awareness",   category: "operations", name: "Extension Video & Guide Library",    points: 20,  description: "Offline-friendly agronomy guides and pest control playbooks." },

  // Marketplace & Finance
  { id: "invoice-pack",     category: "finance_market", name: "Unlimited Digital Invoices",     points: 35,  description: "Create, brand, and export PDF invoices for produce & rentals." },
  { id: "listing-boost",    category: "finance_market", name: "Marketplace Featured Boost",     points: 35,  description: "Pin your harvest or equipment listing at the top of search." },
  { id: "escrow-verify",    category: "finance_market", name: "Verified Seller / Lessor Badge", points: 35,  description: "Priority trust badge for bulk buyers and equipment renters." },
  { id: "profit-ledger",    category: "finance_market", name: "Season Profit & Cost Ledger",    points: 65,  description: "Track input costs, rental spend, and net margin per crop." },

  // Partner & API
  { id: "api-sandbox",      category: "partner_api", name: "Developer REST API Pack (10k calls)",points: 100, description: "Weather, soil health, crop price & AI endpoints for apps." },
  { id: "coop-dashboard",   category: "partner_api", name: "Cooperative Multi-Farm View",        points: 150, description: "Monitor up to 25 member farms and aggregate harvest volume." },
  { id: "bulk-export",      category: "partner_api", name: "Regional Telemetry CSV/JSON Export", points: 65,  description: "Downloadable datasets for NGOs, insurers & researchers." },
];
