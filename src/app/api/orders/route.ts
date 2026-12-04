import { NextRequest, NextResponse } from "next/server";
import { getOrders, createOrder, updateEscrowStatus, EscrowStatus } from "@/src/lib/orderStore";
import { getSessionFromRequest, hasValidApiKey } from "@/src/lib/auth";
import { checkRateLimit } from "@/src/lib/rateLimit";

export async function GET(req: NextRequest) {
  const session = getSessionFromRequest(req);
  const all = getOrders();
  const orders = session && session.plan !== "admin"
    ? all.filter(o => o.ownerId === session.userId || o.ownerId === "demo-farmer")
    : all;
  return NextResponse.json({ ok: true, orders });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`ord:${ip}`, 30)) {
    return NextResponse.json({ ok: false, error: "Rate limit exceeded" }, { status: 429 });
  }

  const session = getSessionFromRequest(req);
  const apiKeyOk = hasValidApiKey(req);
  if (!session && !apiKeyOk) {
    return NextResponse.json({ ok: false, error: "Authentication required" }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (!body.title || typeof body.totalNaira !== "number" || body.totalNaira < 0) {
      return NextResponse.json(
        { ok: false, error: "title and non-negative totalNaira are required" },
        { status: 400 }
      );
    }
    const order = createOrder({
      ownerId: session?.userId ?? "api-buyer",
      title: body.title,
      qty: Number(body.qty) || 1,
      unit: body.unit || "units",
      subtotalNaira: Number(body.subtotalNaira) || body.totalNaira,
      cargoIncluded: Boolean(body.cargoIncluded),
      cargoFeeNaira: Number(body.cargoFeeNaira) || 0,
      totalNaira: body.totalNaira,
      buyerName: body.buyerName || session?.name || "Customer",
      buyerEmail: body.buyerEmail || session?.email || "",
      state: body.state || "Nigeria",
      gateway: body.gateway || "paystack",
      txRef: body.txRef || `ISA-${Date.now()}`,
    });
    return NextResponse.json({ ok: true, order });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid order payload" }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const session = getSessionFromRequest(req);
  const apiKeyOk = hasValidApiKey(req);
  if (!session && !apiKeyOk) {
    return NextResponse.json({ ok: false, error: "Authentication required" }, { status: 401 });
  }

  try {
    const { orderId, escrowStatus } = (await req.json()) as {
      orderId?: string;
      escrowStatus?: EscrowStatus;
    };
    if (!orderId || !escrowStatus) {
      return NextResponse.json({ ok: false, error: "orderId and escrowStatus are required" }, { status: 400 });
    }
    const existingOrder = getOrders().find(o => o.orderId === orderId);
    if (!existingOrder) {
      return NextResponse.json({ ok: false, error: "Order not found" }, { status: 404 });
    }
    if (
      !apiKeyOk &&
      session &&
      session.plan !== "admin" &&
      existingOrder.ownerId !== session.userId &&
      existingOrder.ownerId !== "demo-farmer"
    ) {
      return NextResponse.json({ ok: false, error: "Forbidden: you do not own this order" }, { status: 403 });
    }
    const result = updateEscrowStatus(orderId, escrowStatus);
    if (result.error || !result.order) {
      return NextResponse.json(
        { ok: false, error: result.error || "Order not found" },
        { status: result.error?.includes("not found") ? 404 : 400 }
      );
    }
    return NextResponse.json({ ok: true, order: result.order });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid escrow update" }, { status: 400 });
  }
}
