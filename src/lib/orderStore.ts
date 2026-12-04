import { readDbFile, writeDbFile } from "@/src/lib/db";

export type EscrowStatus =
  | "Held in Escrow"
  | "Cargo Dispatched"
  | "Delivered"
  | "Released to Seller"
  | "Disputed";

export const ALLOWED_ESCROW_TRANSITIONS: Record<EscrowStatus, EscrowStatus[]> = {
  "Held in Escrow": ["Cargo Dispatched", "Disputed"],
  "Cargo Dispatched": ["Delivered", "Released to Seller", "Disputed"],
  "Delivered": ["Released to Seller", "Disputed"],
  "Released to Seller": [],
  "Disputed": [],
};

export interface UnifiedOrder {
  orderId: string;
  ownerId: string;
  title: string;
  qty: number;
  unit: string;
  subtotalNaira: number;
  cargoIncluded: boolean;
  cargoFeeNaira: number;
  totalNaira: number;
  waybillId?: string;
  buyerName: string;
  buyerEmail: string;
  state: string;
  gateway: string;
  txRef: string;
  escrowStatus: EscrowStatus;
  createdAt: string;
}

const SEED_ORDERS: UnifiedOrder[] = [
  {
    orderId: "ORD-2026-841",
    ownerId: "demo-farmer",
    title: "White Maize (Oba Super 6)",
    qty: 20,
    unit: "bags (100kg)",
    subtotalNaira: 960000,
    cargoIncluded: true,
    cargoFeeNaira: 15000,
    totalNaira: 975000,
    waybillId: "WB-KN-4092",
    buyerName: "Amina S.",
    buyerEmail: "amina@kadunamills.ng",
    state: "Kaduna",
    gateway: "paystack",
    txRef: "ISA-PAYSTACK-1796390001",
    escrowStatus: "Cargo Dispatched",
    createdAt: "2026-12-03T10:15:00Z",
  },
];

export function getOrders(): UnifiedOrder[] {
  return readDbFile<UnifiedOrder[]>("orders", SEED_ORDERS);
}

export function createOrder(
  input: Omit<UnifiedOrder, "orderId" | "createdAt" | "escrowStatus" | "waybillId">
): UnifiedOrder {
  const list = readDbFile<UnifiedOrder[]>("orders", [...SEED_ORDERS]);
  const order: UnifiedOrder = {
    ...input,
    orderId: `ORD-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
    waybillId: input.cargoIncluded
      ? `WB-${(input.state || "NG").slice(0, 2).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`
      : undefined,
    escrowStatus: "Held in Escrow",
    createdAt: new Date().toISOString(),
  };
  list.unshift(order);
  writeDbFile("orders", list);
  return order;
}

export function updateEscrowStatus(
  orderId: string,
  nextStatus: EscrowStatus
): { order: UnifiedOrder | null; error?: string } {
  const list = readDbFile<UnifiedOrder[]>("orders", [...SEED_ORDERS]);
  const idx = list.findIndex(o => o.orderId === orderId);
  if (idx < 0) return { order: null, error: "Order not found" };

  const currentStatus = list[idx].escrowStatus;
  const allowed = ALLOWED_ESCROW_TRANSITIONS[currentStatus] ?? [];
  if (!allowed.includes(nextStatus)) {
    return {
      order: null,
      error: `Invalid escrow transition from "${currentStatus}" to "${nextStatus}"`,
    };
  }

  list[idx] = { ...list[idx], escrowStatus: nextStatus };
  writeDbFile("orders", list);
  return { order: list[idx] };
}
