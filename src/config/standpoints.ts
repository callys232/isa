export type UserStandpoint = "farmer" | "buyer" | "equipment_owner" | "partner";

export interface StandpointDefinition {
  id: UserStandpoint;
  label: string;
  shortLabel: string;
  emoji: string;
  badgeClass: string;
  gradient: string;
  headline: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  recommendedRoutes: { label: string; href: string; emoji: string }[];
  keyBenefits: string[];
}

export const DEFAULT_STANDPOINT: UserStandpoint = "farmer";

export const STANDPOINTS: Record<UserStandpoint, StandpointDefinition> = {
  farmer: {
    id: "farmer",
    label: "Farmer / Producer",
    shortLabel: "Farmer",
    emoji: "🌾",
    badgeClass: "bg-green-100 text-green-700",
    gradient: "from-green-600 to-emerald-600",
    headline: "Grow smarter, monitor fields in real time, and sell directly.",
    description:
      "Get AI crop & pest advisory, live IoT soil & weather dashboards, farm task scheduling, on-demand equipment rentals, and direct access to verified buyers.",
    primaryCta: { label: "Open Farm Dashboard", href: "/dashboard" },
    secondaryCta: { label: "Ask AI Hub", href: "/aiassistant" },
    recommendedRoutes: [
      { label: "Farm Dashboard", href: "/dashboard", emoji: "📡" },
      { label: "AI Hub", href: "/aiassistant", emoji: "🤖" },
      { label: "Farm Schedule", href: "/schedule", emoji: "📅" },
      { label: "Rent Equipment", href: "/marketplace/rentals", emoji: "🚜" },
      { label: "Sell Produce", href: "/marketplace", emoji: "🛒" },
      { label: "Invoices", href: "/invoice", emoji: "📄" },
    ],
    keyBenefits: [
      "AI planting, pest detection, yield modeling & price forecasting",
      "Real-time IoT soil moisture, pH, and weather alerts",
      "Kanban & weekly farm task scheduling for your crew",
      "Rent tractors, drones, and cold storage on demand",
    ],
  },
  buyer: {
    id: "buyer",
    label: "Buyer / Offtaker",
    shortLabel: "Buyer",
    emoji: "🛒",
    badgeClass: "bg-blue-100 text-blue-700",
    gradient: "from-blue-600 to-indigo-600",
    headline: "Source verified produce and livestock with escrow protection.",
    description:
      "Browse grade-verified listings across 36 states, track seasonal price forecasts, pay securely via escrow checkout, and manage procurement invoices.",
    primaryCta: { label: "Browse Marketplace", href: "/marketplace" },
    secondaryCta: { label: "View Price Forecasts", href: "/aiassistant?tab=advisor" },
    recommendedRoutes: [
      { label: "Marketplace", href: "/marketplace", emoji: "🛒" },
      { label: "Price Forecaster", href: "/aiassistant?tab=advisor", emoji: "📈" },
      { label: "Checkout", href: "/checkout", emoji: "💳" },
      { label: "Invoices", href: "/invoice", emoji: "📄" },
      { label: "Awareness", href: "/awareness", emoji: "📰" },
    ],
    keyBenefits: [
      "Verified sellers across grains, tubers, livestock & inputs",
      "Escrow-protected payments and nationwide logistics",
      "AI price forecasting to time bulk procurement",
      "Downloadable tax-ready digital invoices",
    ],
  },
  equipment_owner: {
    id: "equipment_owner",
    label: "Equipment Owner / Lessor",
    shortLabel: "Lessor",
    emoji: "🚜",
    badgeClass: "bg-amber-100 text-amber-800",
    gradient: "from-amber-500 to-orange-600",
    headline: "Monetize your tractors, drones, harvesters, and cold storage.",
    description:
      "List idle agricultural machinery for verified farmers nearby, manage booking calendars, track utilization, and issue automated rental invoices.",
    primaryCta: { label: "List Your Equipment", href: "/marketplace/rentals/list-equipment" },
    secondaryCta: { label: "Manage My Rentals", href: "/marketplace/rentals/my-rentals" },
    recommendedRoutes: [
      { label: "List Equipment", href: "/marketplace/rentals/list-equipment", emoji: "➕" },
      { label: "My Rentals", href: "/marketplace/rentals/my-rentals", emoji: "📋" },
      { label: "Browse Rentals", href: "/marketplace/rentals", emoji: "🚜" },
      { label: "Invoices", href: "/invoice", emoji: "📄" },
      { label: "Account Analytics", href: "/account", emoji: "📊" },
    ],
    keyBenefits: [
      "Reach thousands of active farmers needing mechanization",
      "Full booking management, location filtering & verification",
      "Escrow-backed rental payouts and digital invoicing",
      "Track utilization and revenue from your Account hub",
    ],
  },
  partner: {
    id: "partner",
    label: "Agribusiness / Partner / Dev",
    shortLabel: "Partner / Dev",
    emoji: "🏢",
    badgeClass: "bg-purple-100 text-purple-700",
    gradient: "from-purple-600 to-violet-700",
    headline: "Build on Nigeria's agricultural intelligence infrastructure.",
    description:
      "Integrate ISA's REST APIs for weather, soil health, crop prices, and AI diagnostics — or partner on regional analytics, awareness, and enterprise operations.",
    primaryCta: { label: "Explore Developer API", href: "/developers" },
    secondaryCta: { label: "View Platform Analytics", href: "/dashboard" },
    recommendedRoutes: [
      { label: "Developer API", href: "/developers", emoji: "🔌" },
      { label: "Farm Dashboard", href: "/dashboard", emoji: "📡" },
      { label: "AI Hub", href: "/aiassistant", emoji: "🤖" },
      { label: "Awareness Hub", href: "/awareness", emoji: "📰" },
      { label: "Contact Enterprise", href: "/contact", emoji: "💬" },
    ],
    keyBenefits: [
      "REST API endpoints for weather, soil, prices & AI advisory",
      "Built for agri-fintechs, insurers, NGOs, and cooperatives",
      "Regional agro-awareness publishing & video sponsorships",
      "Enterprise SLA & dedicated sandbox API keys",
    ],
  },
};

export const STANDPOINT_LIST: StandpointDefinition[] = [
  STANDPOINTS.farmer,
  STANDPOINTS.buyer,
  STANDPOINTS.equipment_owner,
  STANDPOINTS.partner,
];
