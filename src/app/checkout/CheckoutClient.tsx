"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { usePlan, useLocale } from "@/src/context/UserContext";
import {
  BillingCycle,
  PRICING_TIERS,
  SEASON_MONTHS,
  calculateTierTotal,
  formatNaira,
} from "@/src/config/pricing";
import { BILLABLE_TOOLS, NAIRA_PER_POINT } from "@/src/config/billables";

type PaymentGateway = "paystack" | "habaripay" | "pay_on_install";

export default function CheckoutClient() {
  const params = useSearchParams();
  const { setPlan } = usePlan();
  const { t } = useLocale();

  const rawMode = params.get("mode");
  const mode: "plan" | "bundle" | "order" =
    rawMode === "bundle" ? "bundle" : rawMode === "order" ? "order" : "plan";
  const orderItemName = params.get("item") ?? "Farm Produce Order";
  const orderQty = Math.max(1, Number(params.get("qty") ?? 1) || 1);
  const orderUnit = params.get("unit") ?? "units";
  const orderSubtotal = Math.max(0, Number(params.get("amount") ?? 0) || 0);
  const [bookCargo, setBookCargo] = useState(true);
  const cargoFee = mode === "order" && bookCargo ? 15000 : 0;
  const [createdOrderId, setCreatedOrderId] = useState("");
  const [createdWaybill, setCreatedWaybill] = useState("");
  const planId = params.get("plan") ?? "iot_pro";
  const cycleParam: BillingCycle = params.get("cycle") === "seasonal" ? "seasonal" : "monthly";
  const devicesParam = Math.max(1, Number(params.get("devices") ?? 1) || 1);
  const hectaresParam = Math.max(20, Number(params.get("hectares") ?? 20) || 20);

  const bundleToolIds = useMemo(
    () => (params.get("tools") ?? "").split(",").filter(Boolean),
    [params]
  );
  const bundleTools = useMemo(
    () => BILLABLE_TOOLS.filter(t => bundleToolIds.includes(t.id)),
    [bundleToolIds]
  );
  const bundlePoints = Math.max(
    0,
    Number(params.get("points") ?? bundleTools.reduce((s, t) => s + t.points, 0)) || 0
  );
  const bundleAmount = bundlePoints * NAIRA_PER_POINT;

  const selectedTier =
    PRICING_TIERS.find(t => t.id === planId && t.id !== "free") ??
    PRICING_TIERS.find(t => t.id === "iot_pro")!;

  const [cycle, setCycle] = useState<BillingCycle>(cycleParam);
  const [gateway, setGateway] = useState<PaymentGateway>("paystack");
  const [step, setStep] = useState<"review" | "payment" | "success">("review");
  const [loading, setLoading] = useState(false);
  const [formErr, setFormErr] = useState("");
  const [txRef, setTxRef] = useState("");
  const [form, setForm] = useState({ email: "", name: "", phone: "", state: "" });

  const planTotal = calculateTierTotal(selectedTier, cycle, devicesParam, hectaresParam);
  const totalAmount =
    mode === "bundle"
      ? bundleAmount
      : mode === "order"
      ? orderSubtotal + cargoFee
      : planTotal;

  const whatsappNum = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348004723276";
  const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodeURIComponent(
    `Hello ISA Field Desk, I want to confirm ${
      mode === "bundle" ? `an Agro Bundle (${bundlePoints} pts)` : selectedTier.name
    } (${formatNaira(totalAmount)}). My name is ${form.name || "Farmer"}.`
  )}`;

  const includesHardware =
    mode === "plan"
      ? selectedTier.includesIotDevice
      : bundleTools.some(t => t.category === "iot_hardware" || t.category === "water_ponds");

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleContinue = async () => {
    if (!form.name.trim() || !form.email.includes("@") || !form.phone.trim()) {
      setFormErr("Please enter your full name, valid email, and phone number.");
      return;
    }
    setFormErr("");
    await fetch("/api/auth/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone }),
    }).catch(() => {});
    setStep("payment");
  };

  const handlePayment = async () => {
    setLoading(true);
    setFormErr("");
    const reference = `ISA-${gateway.toUpperCase()}-${Date.now()}`;

    try {
      const verify = async (ref: string) => {
        const res = await fetch("/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            gateway,
            reference: ref,
            amountNaira: totalAmount,
            email: form.email,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.verified) {
          throw new Error(data.error || "Payment verification failed");
        }
        setTxRef(ref);
        if (mode === "order") {
          const orderRes = await fetch("/api/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: orderItemName,
              qty: orderQty,
              unit: orderUnit,
              subtotalNaira: orderSubtotal,
              cargoIncluded: bookCargo,
              cargoFeeNaira: cargoFee,
              totalNaira: totalAmount,
              buyerName: form.name,
              buyerEmail: form.email,
              state: form.state || "Nigeria",
              gateway,
              txRef: ref,
            }),
          });
          const orderData = await orderRes.json();
          if (orderData?.ok && orderData.order) {
            setCreatedOrderId(orderData.order.orderId);
            setCreatedWaybill(orderData.order.waybillId ?? "");
          }
        }
        setPlan("premium");
        setStep("success");
      };

      const paystackKey = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY;
      const squadKey = process.env.NEXT_PUBLIC_SQUAD_PUBLIC_KEY;

      if (
        gateway === "paystack" &&
        paystackKey &&
        !paystackKey.includes("your_paystack") &&
        typeof window !== "undefined" &&
        (window as unknown as { PaystackPop?: { setup: (cfg: unknown) => { openIframe: () => void } } }).PaystackPop
      ) {
        const handler = (window as unknown as { PaystackPop: { setup: (cfg: unknown) => { openIframe: () => void } } }).PaystackPop.setup({
          key: paystackKey,
          email: form.email,
          amount: totalAmount * 100,
          currency: "NGN",
          ref: reference,
          callback: (resp: { reference: string }) => { void verify(resp.reference); },
          onClose: () => setLoading(false),
        });
        handler.openIframe();
        return;
      }

      if (
        gateway === "habaripay" &&
        squadKey &&
        !squadKey.includes("your_squad") &&
        typeof window !== "undefined" &&
        (window as unknown as { squad?: new (cfg: unknown) => { setup: () => void; open: () => void } }).squad
      ) {
        const SquadClass = (window as unknown as { squad: new (cfg: unknown) => { setup: () => void; open: () => void } }).squad;
        const squadInstance = new SquadClass({
          key: squadKey,
          email: form.email,
          amount: totalAmount * 100,
          currency_code: "NGN",
          transaction_ref: reference,
          onSuccess: (resp: { transaction_ref?: string }) => { void verify(resp?.transaction_ref || reference); },
          onClose: () => setLoading(false),
        });
        squadInstance.setup();
        squadInstance.open();
        return;
      }

      await verify(reference);
    } catch (err) {
      setFormErr(err instanceof Error ? err.message : "Payment could not be completed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6">
      <Script src="https://js.paystack.co/v1/inline.js" strategy="afterInteractive" />
      <Script src="https://checkout.squadco.com/widget/squad.min.js" strategy="afterInteractive" />
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <Link href="/premium" className="text-sm text-green-600 font-semibold hover:underline">
            ← Back to Plans &amp; Billables
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900 mt-3">
            {mode === "bundle"
              ? "Complete Your Agro Tool Bundle"
              : mode === "order"
              ? "Escrow Order & Cargo Checkout"
              : `Subscribe to ${selectedTier.name}`}
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            Instant activation · Pay securely via Paystack or GTCO HabariPay (Squad)
          </p>
        </div>

        {step === "success" ? (
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-lg mx-auto">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-5">
              🎉
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">
              {gateway === "pay_on_install" ? "Installation Booked!" : "Payment Confirmed!"}
            </h2>
            {txRef && (
              <p className="text-xs font-mono text-gray-400 mb-3">
                Ref: {txRef}
                {createdOrderId ? ` · Order: ${createdOrderId}` : ""}
                {createdWaybill ? ` · Waybill: ${createdWaybill}` : ""}
              </p>
            )}
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              {mode === "bundle"
                ? `Your ${bundlePoints} points and ${bundleTools.length} selected agro tools are now active.`
                : mode === "order"
                ? `Your payment of ${formatNaira(totalAmount)} is safely Held in Escrow until you confirm delivery.`
                : `Your ${selectedTier.name} plan is now active.`}
              {includesHardware &&
                " An ISA field technician will contact you within 24 hours to schedule installation (48–72 hr turnaround)."}
            </p>
            <div className="space-y-3">
              {mode === "order" && (
                <Link
                  href="/account?tab=purchases"
                  className="block w-full py-3.5 bg-indigo-600 text-white rounded-xl font-extrabold hover:bg-indigo-700 transition-all shadow-md"
                >
                  Track Escrow &amp; Cargo Status →
                </Link>
              )}
              <Link
                href="/dashboard"
                className="block w-full py-3.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-extrabold hover:from-green-700 hover:to-emerald-600 transition-all shadow-md"
              >
                Go to Dashboard →
              </Link>
              <Link
                href="/marketplace/rentals"
                className="block w-full py-3.5 border-2 border-green-300 text-green-700 rounded-xl font-bold hover:bg-green-50 transition-all"
              >
                Browse Equipment &amp; IoT Rentals
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Order summary */}
            <div className="lg:col-span-2 space-y-5">
              <div
                className={`bg-gradient-to-br ${
                  mode === "bundle" ? "from-emerald-600 to-teal-700" : selectedTier.color
                } rounded-2xl p-6 text-white shadow-md`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-extrabold text-lg">
                    {mode === "bundle"
                      ? "Custom Agro Bundle"
                      : mode === "order"
                      ? orderItemName
                      : selectedTier.name}
                  </h3>
                  <span className="bg-white/20 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                    {mode === "bundle"
                      ? `${bundlePoints} pts`
                      : mode === "order"
                      ? "🔒 Escrow"
                      : selectedTier.badge ?? "Plan"}
                  </span>
                </div>

                {mode === "plan" && (
                  <div className="flex bg-white/10 rounded-xl p-1 mb-4">
                    {(["monthly", "seasonal"] as const).map(c => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCycle(c)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          cycle === c ? "bg-white text-gray-900 shadow" : "text-white/75 hover:text-white"
                        }`}
                      >
                        {c === "seasonal" ? `Season (${SEASON_MONTHS}mo · -15%)` : "Monthly"}
                      </button>
                    ))}
                  </div>
                )}

                <div className="text-3xl font-extrabold mb-1">
                  {formatNaira(totalAmount)}
                  <span className="text-sm font-normal text-white/75">
                    {mode === "bundle" || mode === "order"
                      ? " one-time"
                      : cycle === "monthly"
                      ? "/month"
                      : `/${SEASON_MONTHS}mo season`}
                  </span>
                </div>

                {mode === "plan" && selectedTier.includesIotDevice && (
                  <p className="text-xs text-white/85">
                    {selectedTier.baseHectares
                      ? `${hectaresParam} ha · ${devicesParam} IoT devices + maintenance`
                      : `${devicesParam} IoT ${devicesParam === 1 ? "device" : "devices"} + maintenance`}
                  </p>
                )}
              </div>

              {/* Included items */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <h4 className="font-bold text-gray-800 text-sm mb-3">What&apos;s included</h4>
                {mode === "bundle" ? (
                  <ul className="space-y-2">
                    {bundleTools.length > 0 ? (
                      bundleTools.map(t => (
                        <li key={t.id} className="flex items-center justify-between text-xs text-gray-700">
                          <span>✓ {t.name}</span>
                          <span className="font-bold text-gray-900">{t.points} pts</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-xs text-gray-500">Custom {bundlePoints} agro points credit</li>
                    )}
                  </ul>
                ) : (
                  <ul className="space-y-2">
                    {selectedTier.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-xs text-gray-700">
                        <span className="text-green-600 font-bold shrink-0 mt-0.5">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {includesHardware && (
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-xs text-blue-800 space-y-2">
                  <p className="font-extrabold">🔧 48–72hr Field Installation SLA</p>
                  <p className="text-blue-700 leading-relaxed">
                    ISA technicians install, calibrate, and maintain your hardware across all 36 states + FCT at zero repair cost.
                  </p>
                  <p className="text-[11px] text-blue-600 font-medium">{t.hubNote}</p>
                </div>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 transition-all shadow-sm"
              >
                💬 {t.whatsappHelp}
              </a>
            </div>

            {/* Payment form */}
            <div className="lg:col-span-3 bg-white rounded-3xl shadow-lg p-6 sm:p-8">
              {step === "review" && (
                <>
                  <h3 className="font-extrabold text-gray-900 text-lg mb-5">Your Details</h3>
                  {formErr && (
                    <p className="mb-4 text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2.5">
                      {formErr}
                    </p>
                  )}
                  <div className="space-y-4 mb-6">
                    {[
                      { k: "name",  label: "Full Name *",    type: "text",  ph: "Emeka Nwosu" },
                      { k: "email", label: "Email *",        type: "email", ph: "you@email.com" },
                      { k: "phone", label: "Phone / WhatsApp *", type: "tel", ph: "+234 800 000 0000" },
                      { k: "state", label: "Farm State (for hardware dispatch)", type: "text", ph: "e.g. Kano, Oyo, Enugu, FCT" },
                    ].map(({ k, label, type, ph }) => (
                      <div key={k}>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
                        <input
                          type={type}
                          placeholder={ph}
                          value={form[k as keyof typeof form]}
                          onChange={e => update(k, e.target.value)}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-green-300 transition-colors"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Cargo / Logistics 1-Click Option for Produce Orders */}
                  {mode === "order" && (
                    <label className="flex items-start justify-between gap-3 p-4 mb-5 rounded-2xl border-2 border-indigo-200 bg-indigo-50/60 cursor-pointer">
                      <div className="flex items-start gap-2.5">
                        <input
                          type="checkbox"
                          checked={bookCargo}
                          onChange={e => setBookCargo(e.target.checked)}
                          className="mt-1 w-4 h-4 accent-indigo-600"
                        />
                        <div>
                          <p className="text-xs font-extrabold text-indigo-900">
                            🚚 Book ISA Cargo &amp; Waybill Dispatch
                          </p>
                          <p className="text-[11px] text-indigo-700 mt-0.5">
                            Auto-assigns a verified farm-to-market truck &amp; waybill ID for your delivery.
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-extrabold text-indigo-800 shrink-0">+₦15,000</span>
                    </label>
                  )}

                  {/* Order total */}
                  <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>
                        {mode === "bundle"
                          ? `Agro Bundle (${bundlePoints} pts)`
                          : mode === "order"
                          ? `${orderItemName} (${orderQty} ${orderUnit})`
                          : `${selectedTier.name} (${cycle})`}
                      </span>
                      <span>{formatNaira(mode === "order" ? orderSubtotal : totalAmount)}</span>
                    </div>
                    {mode === "order" && bookCargo && (
                      <div className="flex justify-between text-sm text-indigo-700 font-semibold">
                        <span>ISA Cargo &amp; Waybill Dispatch</span>
                        <span>{formatNaira(cargoFee)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-extrabold text-gray-900 border-t pt-2">
                      <span>Total today</span>
                      <span>{formatNaira(totalAmount)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleContinue}
                    className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-extrabold
                               hover:from-green-700 hover:to-emerald-600 hover:shadow-lg transition-all shadow-md"
                  >
                    Continue to Payment →
                  </button>
                </>
              )}

              {step === "payment" && (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <button
                      type="button"
                      onClick={() => setStep("review")}
                      className="text-gray-400 hover:text-gray-700 font-bold text-lg"
                    >
                      ←
                    </button>
                    <h3 className="font-extrabold text-gray-900 text-lg">Choose Payment Gateway</h3>
                  </div>

                  {/* Gateway Selector: Paystack vs GTCO HabariPay (+ Pay on Install for Hardware) */}
                  {formErr && (
                    <p className="mb-4 text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2.5">
                      {formErr}
                    </p>
                  )}
                  <div className={`grid grid-cols-1 ${includesHardware ? "sm:grid-cols-3" : "sm:grid-cols-2"} gap-3 mb-6`}>
                    <button
                      type="button"
                      onClick={() => setGateway("paystack")}
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        gateway === "paystack"
                          ? "border-blue-600 bg-blue-50/70 shadow-sm"
                          : "border-gray-200 hover:border-blue-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="font-extrabold text-sm text-gray-900">Paystack</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                          Cards · USSD
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Verve, Visa, Mastercard, transfer, or USSD.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setGateway("habaripay")}
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        gateway === "habaripay"
                          ? "border-orange-600 bg-orange-50/70 shadow-sm"
                          : "border-gray-200 hover:border-orange-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="font-extrabold text-sm text-gray-900">GTCO HabariPay</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-800">
                          Squad · *737#
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        GTBank *737# USSD, virtual account, or card.
                      </p>
                    </button>

                    {includesHardware && (
                      <button
                        type="button"
                        onClick={() => setGateway("pay_on_install")}
                        className={`p-4 rounded-2xl border-2 text-left transition-all ${
                          gateway === "pay_on_install"
                            ? "border-emerald-600 bg-emerald-50/70 shadow-sm"
                            : "border-gray-200 hover:border-emerald-300"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="font-extrabold text-sm text-gray-900">Pay on Install</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            On-Site
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">
                          {t.payOnInstall}. Pay after technician setup.
                        </p>
                      </button>
                    )}
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 mb-6 text-center">
                    <p className="text-xs text-gray-500 mb-1">
                      Gateway:{" "}
                      <strong className="text-gray-800">
                        {gateway === "paystack"
                          ? "Paystack Nigeria"
                          : gateway === "habaripay"
                          ? "GTCO HabariPay (Squad)"
                          : "Pay on Installation (ISA Field Technician)"}
                      </strong>
                    </p>
                    <p className="text-sm font-extrabold text-gray-900">
                      {form.email} · {formatNaira(totalAmount)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handlePayment}
                    disabled={loading}
                    className={`w-full py-4 rounded-xl font-extrabold text-sm transition-all shadow-lg ${
                      loading
                        ? "bg-green-400 cursor-wait text-white"
                        : gateway === "habaripay"
                        ? "bg-gradient-to-r from-orange-600 to-amber-600 text-white hover:from-orange-700 hover:to-amber-700"
                        : "bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600"
                    }`}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Verifying with {gateway === "paystack" ? "Paystack" : gateway === "habaripay" ? "GTCO HabariPay" : "ISA Field Desk"}…
                      </span>
                    ) : gateway === "pay_on_install" ? (
                      `🔧 Book Installation (${formatNaira(totalAmount)} on setup)`
                    ) : (
                      `🔒 Pay ${formatNaira(totalAmount)} via ${gateway === "paystack" ? "Paystack" : "GTCO HabariPay"}`
                    )}
                  </button>
                  <p className="text-center text-xs text-gray-400 mt-3">
                    7-day money-back guarantee · Zero hidden fees.
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
