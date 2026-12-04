import { NextRequest, NextResponse } from "next/server";
import { getInventory, upsertInventoryItem } from "@/src/lib/inventoryStore";
import { getSessionFromRequest, hasValidApiKey } from "@/src/lib/auth";
import { checkRateLimit } from "@/src/lib/rateLimit";

export async function GET() {
  return NextResponse.json({
    ok: true,
    count: getInventory().length,
    inventory: getInventory(),
  });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`inv:${ip}`, 60)) {
    return NextResponse.json({ ok: false, error: "Rate limit exceeded" }, { status: 429 });
  }

  const session = getSessionFromRequest(req);
  const apiKeyOk = hasValidApiKey(req);
  if (!session && !apiKeyOk) {
    return NextResponse.json(
      { ok: false, error: "Authentication or x-isa-api-key header required" },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as {
      id?: string;
      product?: string;
      quantity?: number;
      unit?: string;
      priceNaira?: number;
      available?: boolean;
      location?: string;
      source?: "agrovoice" | "api" | "manual";
    };

    if (!body.product || typeof body.quantity !== "number" || Number.isNaN(body.quantity)) {
      return NextResponse.json(
        { ok: false, error: "product (string) and valid quantity (number) are required" },
        { status: 400 }
      );
    }

    const item = upsertInventoryItem({
      id: body.id,
      ownerId: session?.userId ?? "api-partner",
      product: body.product,
      quantity: body.quantity,
      unit: body.unit,
      priceNaira: body.priceNaira,
      available: body.available,
      location: body.location,
      source: body.source ?? (apiKeyOk ? "api" : "manual"),
    });

    return NextResponse.json({ ok: true, item });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid inventory payload" }, { status: 400 });
  }
}
