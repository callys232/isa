import { FarmTask } from "@/src/types/schedule";

const today = new Date();
const d = (offset: number) => {
  const dt = new Date(today);
  dt.setDate(dt.getDate() + offset);
  return dt.toISOString().split("T")[0];
};

export const mockScheduleTasks: FarmTask[] = [
  {
    id: 1, title: "Apply NPK 15-15-15 to Maize Field A",
    description: "Use 50kg/ha NPK 15-15-15 on all 4 ridges. Water 1 hour after application. Monitor for leaf burn over next 48h.",
    category: "Fertilizing", priority: "High", status: "In Progress",
    date: d(0), time: "07:00", farm: "Farm A", field: "Field 1 — Maize",
    assignee: "Musa Ibrahim", tags: ["maize", "NPK", "urgent"],
    recurring: "none", progress: 40, estimatedHours: 3, actualHours: 1,
    subtasks: [
      { id: 1, title: "Weigh and prepare fertilizer bags", done: true },
      { id: 2, title: "Apply to rows 1–8", done: true },
      { id: 3, title: "Apply to rows 9–16", done: false },
      { id: 4, title: "Water the field", done: false },
    ],
    createdAt: d(-3),
  },
  {
    id: 2, title: "Drip Irrigation Cycle — Cassava Rows 4–12",
    description: "45-minute drip irrigation on each row. Check soil moisture with meter before and after. Target: 60–70% field capacity.",
    category: "Irrigation", priority: "Critical", status: "Pending",
    date: d(0), time: "06:00", farm: "Farm B", field: "Cassava Block",
    assignee: "Chioma Okonkwo", tags: ["cassava", "irrigation", "daily"],
    recurring: "daily", progress: 0, estimatedHours: 2,
    subtasks: [],
    createdAt: d(-7),
  },
  {
    id: 3, title: "Inspect Tomatoes for Early Blight",
    description: "Visual inspection of all 3 greenhouse beds. Look for dark concentric spots on lower leaves. Apply copper fungicide (2g/L) if spots found.",
    category: "Pest Control", priority: "High", status: "Pending",
    date: d(0), time: "08:30", farm: "Greenhouse 1", field: "Tomato Beds 1–3",
    assignee: "Amaka Eze", tags: ["tomato", "blight", "inspection"],
    recurring: "weekly", progress: 0, estimatedHours: 1.5,
    subtasks: [
      { id: 1, title: "Check Bed 1", done: false },
      { id: 2, title: "Check Bed 2", done: false },
      { id: 3, title: "Check Bed 3", done: false },
      { id: 4, title: "Apply fungicide if needed", done: false },
    ],
    createdAt: d(-2),
  },
  {
    id: 4, title: "Transplant Pepper Seedlings to Field C",
    description: "Move 200 pepper seedlings from nursery trays to Field C rows 1–8. Spacing: 60cm × 45cm. Water immediately after transplanting.",
    category: "Planting", priority: "Medium", status: "Pending",
    date: d(1), time: "07:30", farm: "Farm C", field: "Pepper Plot",
    assignee: "Emeka Nwosu", tags: ["pepper", "transplant"],
    recurring: "none", progress: 0, estimatedHours: 4,
    subtasks: [
      { id: 1, title: "Prepare holes with base manure", done: false },
      { id: 2, title: "Transport seedlings from nursery", done: false },
      { id: 3, title: "Transplant rows 1–4", done: false },
      { id: 4, title: "Transplant rows 5–8", done: false },
      { id: 5, title: "Mulch and water", done: false },
    ],
    createdAt: d(-1),
  },
  {
    id: 5, title: "Harvest Mature Yam Tubers — Section B",
    description: "Use pitchfork carefully to avoid bruising. Sort by size on-site: Grade A (>2kg), Grade B (1–2kg), Grade C (<1kg). Stack in shade.",
    category: "Harvesting", priority: "High", status: "Pending",
    date: d(3), time: "07:00", farm: "Farm A", field: "Yam Section B",
    assignee: "Musa Ibrahim", tags: ["yam", "harvest", "grading"],
    recurring: "none", progress: 0, estimatedHours: 8,
    subtasks: [
      { id: 1, title: "Prepare harvesting tools", done: false },
      { id: 2, title: "Dig rows 1–6", done: false },
      { id: 3, title: "Grade and sort tubers", done: false },
      { id: 4, title: "Record total yield weight", done: false },
    ],
    createdAt: d(-5),
  },
  {
    id: 6, title: "Apply Pre-Emergence Herbicide — Cassava",
    description: "Spray Atrazine 80WP at 2.5kg/ha before cassava germination. Use knapsack sprayer, maintain even coverage. Avoid spraying near water channels.",
    category: "Pest Control", priority: "Medium", status: "Pending",
    date: d(2), time: "07:00", farm: "Farm B", field: "New Cassava Block",
    assignee: "Chioma Okonkwo", tags: ["cassava", "herbicide", "pre-emergence"],
    recurring: "none", progress: 0, estimatedHours: 3,
    subtasks: [],
    createdAt: d(-1),
  },
  {
    id: 7, title: "Soil pH Testing — Farm C All Fields",
    description: "Use digital pH meter (calibrate first with buffer solution). Test 5 points per field at 15cm depth. Record results in field log.",
    category: "Soil Prep", priority: "Medium", status: "Pending",
    date: d(4), time: "09:00", farm: "Farm C", field: "All Fields",
    assignee: "Amaka Eze", tags: ["soil", "pH", "testing"],
    recurring: "monthly", progress: 0, estimatedHours: 2,
    subtasks: [
      { id: 1, title: "Calibrate pH meter", done: false },
      { id: 2, title: "Test Field 1 (5 points)", done: false },
      { id: 3, title: "Test Field 2 (5 points)", done: false },
      { id: 4, title: "Test Field 3 (5 points)", done: false },
      { id: 5, title: "Record results and recommend lime/sulphur", done: false },
    ],
    createdAt: d(-2),
  },
  {
    id: 8, title: "Drip System Maintenance — Replace Emitters",
    description: "Check all emitters in Tomato block for blockages. Replace clogged emitters with new 2L/h drippers. Flush lateral lines for 5 minutes.",
    category: "Equipment", priority: "Low", status: "Pending",
    date: d(5), farm: "Greenhouse 1", field: "Drip System",
    assignee: "Musa Ibrahim", tags: ["drip", "maintenance", "emitters"],
    recurring: "monthly", progress: 0, estimatedHours: 2.5,
    subtasks: [],
    createdAt: d(-4),
  },
  {
    id: 9, title: "Record Sensor Readings — All Farms",
    description: "Log soil moisture, temperature, and pH from all IoT sensors. Upload to dashboard. Flag any readings outside normal range.",
    category: "General", priority: "Low", status: "Done",
    date: d(-1), time: "08:00", farm: "All Farms",
    assignee: "Chioma Okonkwo", tags: ["sensors", "monitoring"],
    recurring: "daily", progress: 100, estimatedHours: 1, actualHours: 0.75,
    subtasks: [
      { id: 1, title: "Farm A sensors", done: true },
      { id: 2, title: "Farm B sensors", done: true },
      { id: 3, title: "Farm C sensors", done: true },
    ],
    createdAt: d(-8),
  },
  {
    id: 10, title: "Weekly Market Price Survey",
    description: "Call Bodija, Mile 12, and Dawanau markets. Record current prices for tomatoes, maize, and pepper. Update price tracker spreadsheet.",
    category: "Marketing", priority: "Medium", status: "Done",
    date: d(-2), farm: "Office", assignee: "Amaka Eze",
    tags: ["prices", "market", "weekly"],
    recurring: "weekly", progress: 100, estimatedHours: 1, actualHours: 1.5,
    subtasks: [],
    createdAt: d(-9),
  },
  {
    id: 11, title: "Tractor Servicing — Pre-Harvest Check",
    description: "Oil change, tyre pressure, brake check, PTO shaft inspection. Book with AgroMech Services if internal service not possible.",
    category: "Equipment", priority: "High", status: "Overdue",
    date: d(-3), farm: "Farm A", assignee: "Musa Ibrahim",
    tags: ["tractor", "service", "pre-harvest"],
    recurring: "none", progress: 20, estimatedHours: 4,
    subtasks: [
      { id: 1, title: "Check oil level and change if needed", done: true },
      { id: 2, title: "Check and inflate tyres", done: false },
      { id: 3, title: "Inspect brakes", done: false },
      { id: 4, title: "Test PTO shaft", done: false },
    ],
    createdAt: d(-10),
  },
  {
    id: 12, title: "Plant Cover Crop in Fallow Section",
    description: "Sow Mucuna (velvet bean) as cover crop in the 2ha fallow section. Inoculate seed with Rhizobium before sowing. Will fix nitrogen for next season.",
    category: "Planting", priority: "Low", status: "Pending",
    date: d(7), farm: "Farm A", field: "Fallow 2ha",
    tags: ["cover crop", "mucuna", "nitrogen-fixing"],
    recurring: "none", progress: 0, estimatedHours: 5,
    subtasks: [],
    createdAt: d(-1),
  },
];

export const AI_TASK_SUGGESTIONS = [
  { title: "Apply potassium boost to tomatoes at flowering stage", category: "Fertilizing" as const, priority: "High" as const, reason: "Tomatoes are likely at 6–8 weeks — potassium at flowering increases fruit set by 25%." },
  { title: "Scout for Fall Armyworm — peak activity this week", category: "Pest Control" as const, priority: "Critical" as const, reason: "Current humidity and temperature match FAW outbreak conditions. Scout every 48h." },
  { title: "Prepare seed beds for dry-season onions", category: "Soil Prep" as const, priority: "Medium" as const, reason: "Dry season onion should be planted in the next 2–3 weeks for optimal yield." },
  { title: "Install shade nets over pepper nursery", category: "Equipment" as const, priority: "Medium" as const, reason: "Afternoon temperatures are 38°C+ — shade nets reduce seedling mortality by 60%." },
  { title: "Arrange cold storage for upcoming tomato harvest", category: "Marketing" as const, priority: "High" as const, reason: "Tomato market price peaks in 6 weeks — cold storage now lets you sell at the right time." },
];

export const TEAM_MEMBERS = ["Musa Ibrahim", "Chioma Okonkwo", "Amaka Eze", "Emeka Nwosu", "Tunde Adeyemi"];
export const FARM_NAMES   = ["Farm A", "Farm B", "Farm C", "Greenhouse 1", "All Farms"];
