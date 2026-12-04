import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, getSessionFromRequest, signSession } from "@/src/lib/auth";
import { upgradeUserPlan } from "@/src/lib/userStore";

interface VerifyRequestBody {
  gateway: "paystack" | "habaripay" | "pay_on_install";
  reference: string;
  amountNaira: number;
  email: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as VerifyRequestBody;
    const { gateway, reference, amountNaira, email } = body;

    if (!reference || !gateway) {
      return NextResponse.json({ verified: false, error: "Missing payment reference or gateway" }, { status: 400 });
    }

    if (gateway === "pay_on_install") {
      return NextResponse.json({
        verified: true,
        mode: "pay_on_install",
        gateway,
        reference,
        amountNaira,
        message: "Installation booking recorded. Pay ISA technician upon hardware setup.",
      });
    }

    if (gateway === "paystack") {
      const secret = process.env.PAYSTACK_SECRET_KEY;
      if (secret && !secret.includes("your_paystack")) {
        const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
          headers: { Authorization: `Bearer ${secret}` },
        });
        const data = await res.json();
        const ok = data?.status && data?.data?.status === "success";
        const custEmail = data?.data?.customer?.email ?? email;
        if (ok && custEmail) upgradeUserPlan(custEmail, "premium");
        const out = NextResponse.json({
          verified: ok,
          mode: "live",
          gateway,
          reference,
          amountNaira: ok ? data.data.amount / 100 : amountNaira,
          email: custEmail,
        }, { status: ok ? 200 : 400 });
        const existing = getSessionFromRequest(req);
        if (ok && existing) {
          out.cookies.set(SESSION_COOKIE_NAME, signSession({ ...existing, plan: "premium" }), {
            httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 7,
          });
        }
        return out;
      }
    }

    if (gateway === "habaripay") {
      const secret = process.env.SQUAD_SECRET_KEY;
      if (secret && !secret.includes("your_squad")) {
        const res = await fetch(`https://api-d.squadco.com/transaction/verify/${encodeURIComponent(reference)}`, {
          headers: { Authorization: `Bearer ${secret}` },
        });
        const data = await res.json();
        const ok = data?.status === 200 && data?.data?.transaction_status === "Success";
        const custEmail = data?.data?.email ?? email;
        if (ok && custEmail) upgradeUserPlan(custEmail, "premium");
        const out = NextResponse.json({
          verified: ok,
          mode: "live",
          gateway,
          reference,
          amountNaira: ok ? data.data.transaction_amount / 100 : amountNaira,
          email: custEmail,
        }, { status: ok ? 200 : 400 });
        const existing = getSessionFromRequest(req);
        if (ok && existing) {
          out.cookies.set(SESSION_COOKIE_NAME, signSession({ ...existing, plan: "premium" }), {
            httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 7,
          });
        }
        return out;
      }
    }

    // Sandbox fallback when live secret keys are not configured
    if (email) upgradeUserPlan(email, "premium");
    const sandboxRes = NextResponse.json({
      verified: true,
      mode: "sandbox",
      gateway,
      reference,
      amountNaira,
      email,
    });
    const existing = getSessionFromRequest(req);
    if (existing) {
      sandboxRes.cookies.set(SESSION_COOKIE_NAME, signSession({ ...existing, plan: "premium" }), {
        httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 7,
      });
    }
    return sandboxRes;
  } catch {
    return NextResponse.json({ verified: false, error: "Verification failed" }, { status: 500 });
  }
}
