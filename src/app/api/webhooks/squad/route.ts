import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createOrder } from "@/src/lib/orderStore";
import { upgradeUserPlan } from "@/src/lib/userStore";

export async function POST(req: NextRequest) {
  const secret = process.env.SQUAD_SECRET_KEY;
  if (!secret || secret.includes("your_squad")) {
    return NextResponse.json({ ok: false, error: "SQUAD_SECRET_KEY not configured" }, { status: 503 });
  }

  const rawBody = await req.text();
  const signature = req.headers.get("x-squad-encrypted-body") || "";
  const expected = crypto.createHmac("sha512", secret).update(rawBody).digest("hex").toUpperCase();

  const sigBuf = Buffer.from(signature.toUpperCase());
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return NextResponse.json({ ok: false, error: "Invalid Squad webhook signature" }, { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody) as {
      Event?: string;
      Body?: { transaction_ref?: string; amount?: number; email?: string };
    };

    if (event.Event === "charge_successful" && event.Body?.transaction_ref) {
      const custEmail = event.Body.email || "";
      if (custEmail) upgradeUserPlan(custEmail, "premium");
      createOrder({
        ownerId: event.Body.email || "squad-buyer",
        title: "GTCO HabariPay Verified Order",
        qty: 1,
        unit: "order",
        subtotalNaira: (event.Body.amount ?? 0) / 100,
        cargoIncluded: false,
        cargoFeeNaira: 0,
        totalNaira: (event.Body.amount ?? 0) / 100,
        buyerName: event.Body.email || "HabariPay Customer",
        buyerEmail: event.Body.email || "",
        state: "Nigeria",
        gateway: "habaripay",
        txRef: event.Body.transaction_ref,
      });
    }
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed webhook body" }, { status: 400 });
  }
}
