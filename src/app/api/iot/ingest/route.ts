import { NextRequest, NextResponse } from "next/server";
import { getIotDevices, upsertIotTelemetry, IotDeviceType } from "@/src/lib/iotStore";
import { getSessionFromRequest, hasValidApiKey } from "@/src/lib/auth";
import { checkRateLimit } from "@/src/lib/rateLimit";

export async function GET() {
  return NextResponse.json({
    ok: true,
    count: getIotDevices().length,
    devices: getIotDevices(),
  });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`iot:${ip}`, 120)) {
    return NextResponse.json({ ok: false, error: "Rate limit exceeded" }, { status: 429 });
  }

  const session = getSessionFromRequest(req);
  const apiKeyOk = hasValidApiKey(req);
  if (!session && !apiKeyOk) {
    return NextResponse.json(
      { ok: false, error: "Session or x-isa-api-key header required" },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as {
      deviceId?: string;
      type?: IotDeviceType;
      name?: string;
      zone?: string;
      metrics?: Record<string, number | string>;
      relayState?: "ON" | "OFF";
      acknowledge?: boolean;
    };

    if (!body.deviceId) {
      return NextResponse.json({ ok: false, error: "deviceId is required" }, { status: 400 });
    }

    const updated = upsertIotTelemetry({
      deviceId: body.deviceId,
      ownerId: session?.userId ?? "iot-gateway",
      type: body.type,
      name: body.name,
      zone: body.zone,
      metrics: body.metrics,
      relayState: body.relayState,
      acknowledge: body.acknowledge,
    });

    return NextResponse.json({ ok: true, device: updated });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid IoT payload" }, { status: 400 });
  }
}
