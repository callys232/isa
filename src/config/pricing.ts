import { Plan } from "@/src/context/UserContext";

export type BillingCycle = "monthly" | "seasonal";

export interface PricingTier {
  id: "free" | "growth" | "iot_pro" | "enterprise";
  userPlan: Plan;
  name: string;
  tagline: string;
  badge?: string;
  monthlyPrice: number;
  seasonalPrice: number; // 5-month harvest season (~15% discount)
  includesIotDevice: boolean;
  extraDeviceMonthly?: number;
  extraDeviceSeasonal?: number;
  baseHectares?: number;
  extraHectareMonthly?: number;
  extraHectareSeasonal?: number;
  color: string;
  border: string;
  features: string[];
  ctaLabel: string;
}

export const SEASON_MONTHS = 5;

export interface IotDeviceTool {
  name: string;
  explanation: string;
}

export interface IotDeviceCatalogItem {
  id: string;
  name: string;
  emoji: string;
  image: string;
  description: string;
  monthlyAddon: number;
  tools: IotDeviceTool[];
}

export const ISA_IOT_DEVICES: IotDeviceCatalogItem[] = [
  {
    id: "soil_texture",
    name: "Soil & Texture Sensor Kit",
    emoji: "🌱",
    image: "/images/hardware/soil-texture-kit.jpg",
    description: "Multi-depth field probe for soil moisture, texture profiling, pH, temperature & nutrient telemetry.",
    monthlyAddon: 10000,
    tools: [
      { name: "Multi-Depth Moisture & Texture Probe", explanation: "Reads water retention across sand, loam, and clay layers so you irrigate only when roots need it." },
      { name: "Soil pH & EC Nutrient Sensor", explanation: "Tracks acidity and fertilizer salt levels to prevent nutrient lockup and wasted NPK." },
      { name: "Solar GSM Telemetry Hub", explanation: "Sends live readings every 15 minutes over 4G/GSM with zero farm Wi-Fi required." },
    ],
  },
  {
    id: "fish_pond",
    name: "Fish Pond Water Quality Monitor",
    emoji: "🐟",
    image: "/images/hardware/fish-pond-monitor.jpg",
    description: "Continuous dissolved oxygen, pH, water temperature & ammonia monitoring for catfish and tilapia ponds.",
    monthlyAddon: 12000,
    tools: [
      { name: "Dissolved Oxygen (DO) Probe", explanation: "Alerts you via SMS/WhatsApp before oxygen drops at night, preventing sudden fish die-offs." },
      { name: "Pond pH & Ammonia Sensor", explanation: "Detects feed waste buildup early so you know the exact day to flush or change pond water." },
      { name: "Water Temp & Solar Buoy", explanation: "Monitors thermal stress and keeps probes powered 24/7 with zero grid electricity." },
    ],
  },
  {
    id: "water_geepee",
    name: "Geepee Tank & Water Control System",
    emoji: "🚰",
    image: "/images/hardware/geepee-water-control.jpg",
    description: "Automated Geepee tank level sensing, borehole pump relay control, dry-run protection & irrigation valves.",
    monthlyAddon: 11000,
    tools: [
      { name: "Ultrasonic Tank Level Sensor", explanation: "Mounts on top of any Geepee or overhead tank to track exact water volume on your phone." },
      { name: "Smart Pump Relay & Dry-Run Guard", explanation: "Automatically turns your borehole or surface pump on/off and cuts power if water runs dry." },
      { name: "Motorized Irrigation Valve", explanation: "Opens and closes drip or sprinkler zones on schedule—or directly from the ISA dashboard." },
    ],
  },
  {
    id: "farm_rover",
    name: "ISA Farm Rover",
    emoji: "🤖",
    image: "/images/hardware/farm-rover.jpg",
    description: "All-terrain field scouting rover for crop health imaging, pest spotting & soil texture mapping.",
    monthlyAddon: 25000,
    tools: [
      { name: "RGB + NDVI Crop Camera Mast", explanation: "Captures close-up leaf and canopy scans to spot blight, fall armyworm, or water stress early." },
      { name: "Articulated Soil Texture Arm", explanation: "Samples soil compaction and moisture across multiple ridges during each autonomous patrol." },
      { name: "Solar 4WD Scouting Chassis", explanation: "Navigates row crops up to 15 hectares/day with full maintenance and parts covered by ISA." },
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "free",
    userPlan: "free",
    name: "Starter (Free)",
    tagline: "Sell produce for free & access core agro tools.",
    monthlyPrice: 0,
    seasonalPrice: 0,
    includesIotDevice: false,
    color: "from-gray-600 to-slate-700",
    border: "border-gray-200",
    features: [
      "Free Agro Marketplace listings (escrow-protected)",
      "Browse & book equipment rentals",
      "LGA weather & rainfall alerts (no hardware needed)",
      "AI Plant Advisor & Pest Detector (5 queries/day)",
      "Up to 5 digital invoices / month",
    ],
    ctaLabel: "Start Free",
  },
  {
    id: "growth",
    userPlan: "premium",
    name: "Farmer Growth",
    tagline: "Full AI & farm operations without IoT hardware.",
    badge: "Best for Smallholders",
    monthlyPrice: 3500,
    seasonalPrice: 15000,
    includesIotDevice: false,
    color: "from-green-600 to-emerald-600",
    border: "border-green-300",
    features: [
      "Everything in Starter, plus:",
      "Unlimited AI Yield Predictor & Price Forecaster",
      "Farm Schedule (Kanban & weekly crew planner)",
      "Unlimited digital invoices with PDF export",
      "Priority tractor & equipment booking",
    ],
    ctaLabel: "Choose Growth",
  },
  {
    id: "iot_pro",
    userPlan: "premium",
    name: "IoT Sensor Kit + Pro",
    tagline: "Rented ISA soil & weather hardware + full Pro suite.",
    badge: "Most Popular",
    monthlyPrice: 18000,
    seasonalPrice: 76500,
    includesIotDevice: true,
    extraDeviceMonthly: 10000,
    extraDeviceSeasonal: 42500,
    color: "from-blue-600 to-indigo-700",
    border: "border-blue-500",
    features: [
      "1× ISA Soil & Weather IoT Device included",
      "Free installation, calibration & hardware maintenance",
      "Live soil moisture, pH, temp & humidity dashboard",
      "Automated SMS/WhatsApp irrigation & pest alerts",
      "All Farmer Growth AI, Schedule & Invoice tools",
    ],
    ctaLabel: "Rent Kit & Subscribe",
  },
  {
    id: "enterprise",
    userPlan: "premium",
    name: "Cooperative / Partner",
    tagline: "Scaled by farm size (hectares) & required IoT devices.",
    monthlyPrice: 45000,
    seasonalPrice: 191250,
    includesIotDevice: true,
    extraDeviceMonthly: 8500,
    extraDeviceSeasonal: 36000,
    baseHectares: 20,
    extraHectareMonthly: 500,
    extraHectareSeasonal: 2125,
    color: "from-purple-600 to-violet-700",
    border: "border-purple-300",
    features: [
      "Base covers up to 20 ha + 3× ISA IoT Devices",
      "Scaled by total hectares & additional IoT devices",
      "Multi-farm & cooperative member dashboard",
      "Equipment fleet management & payout analytics",
      "Full Developer REST API & dedicated technician",
    ],
    ctaLabel: "Configure & Subscribe",
  },
];

export function calculateTierTotal(
  tier: PricingTier,
  cycle: BillingCycle,
  deviceCount = 1,
  hectares = 20
): number {
  const base = cycle === "monthly" ? tier.monthlyPrice : tier.seasonalPrice;
  if (!tier.includesIotDevice) return base;

  const includedDevices = tier.id === "enterprise" ? 3 : 1;
  const extraDevices = Math.max(0, deviceCount - includedDevices);
  const perExtraDevice =
    cycle === "monthly"
      ? (tier.extraDeviceMonthly ?? 0)
      : (tier.extraDeviceSeasonal ?? 0);

  let hectareCost = 0;
  if (tier.baseHectares && tier.extraHectareMonthly) {
    const extraHectares = Math.max(0, hectares - tier.baseHectares);
    const perExtraHa =
      cycle === "monthly"
        ? tier.extraHectareMonthly
        : (tier.extraHectareSeasonal ?? Math.round(tier.extraHectareMonthly * SEASON_MONTHS * 0.85));
    hectareCost = extraHectares * perExtraHa;
  }

  return base + extraDevices * perExtraDevice + hectareCost;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
