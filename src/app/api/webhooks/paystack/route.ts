import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createOrder } from "@/src/lib/orderStore";
import { upgradeUserPlan } from "@/src/lib/userStore";

export async function POST(req: NextRequest) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret || secret.includes("your_paystack")) {
    return NextResponse.json({ ok: false, error: "PAYSTACK_SECRET_KEY not configured" }, { status: 503 });
  }

  const rawBody = await req.text();
  const signature = req.headers.get("x-paystack-signature") || "";
  const expected = crypto.createHmac("sha512", secret).update(rawBody).digest("hex");

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return NextResponse.json({ ok: false, error: "Invalid Paystack webhook signature" }, { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody) as {
      event?: string;
      data?: { reference?: string; amount?: number; customer?: { email?: string }; metadata?: { title?: string } };
    };

    if (event.event === "charge.success" && event.data?.reference) {
      const custEmail = event.data.customer?.email || "";
      if (custEmail) upgradeUserPlan(custEmail, "premium");
      createOrder({
        ownerId: event.data.customer?.email || "webhook-buyer",
        title: event.data.metadata?.title || "Paystack Verified Order",
        qty: 1,
        unit: "order",
        subtotalNaira: (event.data.amount ?? 0) / 100,
        cargoIncluded: false,
        cargoFeeNaira: 0,
        totalNaira: (event.data.amount ?? 0) / 100,
        buyerName: event.data.customer?.email || "Paystack Customer",
        buyerEmail: event.data.customer?.email || "",
        state: "Nigeria",
        gateway: "paystack",
        txRef: event.data.reference,
      });
    }
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed webhook body" }, { status: 400 });
  }
}
