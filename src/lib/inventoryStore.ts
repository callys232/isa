import { readDbFile, writeDbFile } from "@/src/lib/db";

export interface InventoryItem {
  id: string;
  ownerId: string;
  product: string;
  quantity: number;
  unit: string;
  priceNaira?: number;
  emoji?: string;
  available: boolean;
  location: string;
  updatedAt: string;
  source: "agrovoice" | "api" | "manual";
}

const DEFAULT_INVENTORY: InventoryItem[] = [
  {
    id: "INV-001",
    ownerId: "demo-farmer",
    product: "White Maize (Oba Super 6)",
    quantity: 45,
    unit: "bags (100kg)",
    priceNaira: 48000,
    emoji: "🌽",
    available: true,
    location: "Kano",
    updatedAt: new Date().toISOString(),
    source: "manual",
  },
  {
    id: "INV-002",
    ownerId: "demo-farmer",
    product: "Clarias Catfish (Table Size)",
    quantity: 180,
    unit: "kg",
    priceNaira: 3200,
    emoji: "🐟",
    available: true,
    location: "Ibadan, Oyo",
    updatedAt: new Date().toISOString(),
    source: "manual",
  },
  {
    id: "INV-003",
    ownerId: "demo-farmer",
    product: "Puna Yam Tubers",
    quantity: 0,
    unit: "tubers",
    priceNaira: 2500,
    emoji: "🍠",
    available: false,
    location: "Makurdi, Benue",
    updatedAt: new Date().toISOString(),
    source: "manual",
  },
];

export function getInventory(): InventoryItem[] {
  return readDbFile<InventoryItem[]>("inventory", DEFAULT_INVENTORY);
}

export function upsertInventoryItem(input: {
  id?: string;
  ownerId?: string;
  product: string;
  quantity: number;
  unit?: string;
  priceNaira?: number;
  available?: boolean;
  location?: string;
  source?: "agrovoice" | "api" | "manual";
}): InventoryItem {
  const list = readDbFile<InventoryItem[]>("inventory", [...DEFAULT_INVENTORY]);
  const idx = list.findIndex(
    item =>
      (input.id && item.id === input.id) ||
      item.product.toLowerCase() === input.product.toLowerCase()
  );

  const available = input.available ?? input.quantity > 0;
  if (idx >= 0) {
    const existing = list[idx];
    const updated: InventoryItem = {
      ...existing,
      quantity: Math.max(0, input.quantity),
      unit: input.unit ?? existing.unit,
      priceNaira: input.priceNaira ?? existing.priceNaira,
      available,
      location: input.location ?? existing.location,
      updatedAt: new Date().toISOString(),
      source: input.source ?? "manual",
    };
    list[idx] = updated;
    writeDbFile("inventory", list);
    return updated;
  }

  const created: InventoryItem = {
    id: `INV-${String(list.length + 1).padStart(3, "0")}`,
    ownerId: input.ownerId ?? "demo-farmer",
    product: input.product,
    quantity: Math.max(0, input.quantity),
    unit: input.unit ?? "units",
    priceNaira: input.priceNaira ?? 25000,
    available,
    location: input.location ?? "Nigeria",
    updatedAt: new Date().toISOString(),
    source: input.source ?? "manual",
  };
  list.unshift(created);
  writeDbFile("inventory", list);
  return created;
}
