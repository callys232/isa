import { UserStandpoint } from "@/src/config/standpoints";

export type ServiceTier = "Free" | "Freemium" | "Premium" | "API Tier";
export type ServiceIconKey =
  | "store"
  | "tractor"
  | "microchip"
  | "robot"
  | "code"
  | "calendar"
  | "invoice"
  | "lightbulb"
  | "seedling";

export interface RoleOverride {
  description?: string;
  cta?: string;
  href?: string;
}

export interface ServiceDefinition {
  id: string;
  name: string;
  description: string;
  defaultCta: string;
  href: string;
  category: "primary" | "secondary";
  iconKey: ServiceIconKey;
  tier: ServiceTier;
  tierBadgeClass: string;
  gradient: string;
  borderColor: string;
  standpoints: UserStandpoint[];
  roleOverrides?: Partial<Record<UserStandpoint, RoleOverride>>;
}

export const SERVICES: ServiceDefinition[] = [
  {
    id: "marketplace",
    name: "Agro Marketplace",
    description:
      "Buy and sell crops, livestock, seeds, fertilizer, and inputs nationwide with escrow-protected payments, verified sellers, and logistics.",
    defaultCta: "Explore Marketplace",
    href: "/marketplace",
    category: "primary",
    iconKey: "store",
    tier: "Free",
    tierBadgeClass: "bg-green-100 text-green-700",
    gradient: "from-green-50 to-emerald-50",
    borderColor: "border-green-200",
    standpoints: ["farmer", "buyer"],
    roleOverrides: {
      farmer: {
        description:
          "List your harvest directly to verified bulk buyers across 36 states with escrow protection and transparent market pricing.",
        cta: "Sell Your Harvest",
      },
      buyer: {
        description:
          "Source grade-verified produce, grains, tubers, and livestock nationwide with escrow-protected checkout and logistics.",
        cta: "Source Verified Produce",
      },
    },
  },
  {
    id: "rentals",
    name: "Equipment Rentals",
    description:
      "Rent tractors, sprayers, drones, harvesters, and cold storage on demand — or list idle machinery to earn steady rental income.",
    defaultCta: "Browse Equipment",
    href: "/marketplace/rentals",
    category: "primary",
    iconKey: "tractor",
    tier: "Free",
    tierBadgeClass: "bg-amber-100 text-amber-800",
    gradient: "from-amber-50 to-orange-50",
    borderColor: "border-amber-200",
    standpoints: ["farmer", "equipment_owner"],
    roleOverrides: {
      farmer: {
        description:
          "Book tractors, drones, harvesters, and cold storage by the day, week, or month — zero ownership commitment.",
        cta: "Rent Farm Equipment",
        href: "/marketplace/rentals",
      },
      equipment_owner: {
        description:
          "List your tractors, trucks, drones, or cold storage for hire and manage bookings, payouts, and utilization in one place.",
        cta: "List Your Equipment",
        href: "/marketplace/rentals/list-equipment",
      },
    },
  },
  {
    id: "dashboard",
    name: "Farm Dashboard",
    description:
      "Real-time IoT sensor telemetry — soil moisture, temperature, pH, humidity, smart weather forecasts, and automated crop health alerts.",
    defaultCta: "Open Farm Dashboard",
    href: "/dashboard",
    category: "primary",
    iconKey: "microchip",
    tier: "Freemium",
    tierBadgeClass: "bg-blue-100 text-blue-700",
    gradient: "from-blue-50 to-sky-50",
    borderColor: "border-blue-200",
    standpoints: ["farmer", "partner"],
    roleOverrides: {
      partner: {
        description:
          "Monitor regional field telemetry, soil health indicators, and weather alerts across partner farms in real time.",
        cta: "View Telemetry Dashboard",
      },
    },
  },
  {
    id: "ai-hub",
    name: "AI Hub & Crop Advisor",
    description:
      "Unified AI Command Center: planting recommendations, photo pest & disease detection, yield modeling, and seasonal price forecasting.",
    defaultCta: "Launch AI Hub",
    href: "/aiassistant",
    category: "primary",
    iconKey: "robot",
    tier: "Freemium",
    tierBadgeClass: "bg-purple-100 text-purple-700",
    gradient: "from-purple-50 to-violet-50",
    borderColor: "border-purple-200",
    standpoints: ["farmer", "buyer", "partner"],
    roleOverrides: {
      buyer: {
        description:
          "Use AI Price Forecaster to time bulk procurement and predict seasonal commodity price swings across Nigerian markets.",
        cta: "Open Price Forecaster",
        href: "/aiassistant?tab=advisor",
      },
    },
  },
  {
    id: "developers",
    name: "Developer API",
    description:
      "REST APIs for weather, soil health, market prices, and AI endpoints built for agri-fintechs, insurers, and partners.",
    defaultCta: "View API Docs",
    href: "/developers",
    category: "secondary",
    iconKey: "code",
    tier: "API Tier",
    tierBadgeClass: "bg-gray-100 text-gray-700",
    gradient: "from-gray-50 to-slate-50",
    borderColor: "border-gray-200",
    standpoints: ["partner"],
  },
  {
    id: "schedule",
    name: "Farm Schedule",
    description:
      "Plan and track planting, irrigation, spraying, crew tasks, and harvest timelines on Kanban or weekly views.",
    defaultCta: "Open Schedule",
    href: "/schedule",
    category: "secondary",
    iconKey: "calendar",
    tier: "Premium",
    tierBadgeClass: "bg-indigo-100 text-indigo-700",
    gradient: "from-purple-50 to-indigo-50",
    borderColor: "border-indigo-200",
    standpoints: ["farmer"],
  },
  {
    id: "invoice",
    name: "Digital Invoices",
    description:
      "Create, send, and track produce sales or equipment rental invoices with PDF export (5 free/month).",
    defaultCta: "Manage Invoices",
    href: "/invoice",
    category: "secondary",
    iconKey: "invoice",
    tier: "Freemium",
    tierBadgeClass: "bg-indigo-100 text-indigo-700",
    gradient: "from-indigo-50 to-blue-50",
    borderColor: "border-indigo-200",
    standpoints: ["farmer", "buyer", "equipment_owner"],
  },
  {
    id: "awareness",
    name: "Awareness & Agro-Tech",
    description:
      "Stay informed with agro news, market intelligence, pest guides, and educational video resources.",
    defaultCta: "Explore Hub",
    href: "/awareness",
    category: "secondary",
    iconKey: "lightbulb",
    tier: "Free",
    tierBadgeClass: "bg-amber-100 text-amber-700",
    gradient: "from-amber-50 to-yellow-50",
    borderColor: "border-amber-200",
    standpoints: ["farmer", "buyer", "equipment_owner", "partner"],
  },
  {
    id: "agro",
    name: "Partner Farms",
    description:
      "Explore verified partner farms, produce catalogs, and regional agricultural resources.",
    defaultCta: "View Partner Farms",
    href: "/agro",
    category: "secondary",
    iconKey: "seedling",
    tier: "Free",
    tierBadgeClass: "bg-green-100 text-green-700",
    gradient: "from-green-50 to-teal-50",
    borderColor: "border-green-200",
    standpoints: ["buyer", "partner"],
  },
];
