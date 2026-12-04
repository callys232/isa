import crypto from "crypto";
import { NextRequest } from "next/server";

export type SessionPlan = "free" | "premium" | "admin";
export type SessionRole = "farmer" | "buyer" | "equipment_owner" | "partner";

export interface SessionPayload {
  userId: string;
  name: string;
  email: string;
  phone: string;
  plan: SessionPlan;
  role: SessionRole;
  exp: number;
}

export const SESSION_COOKIE_NAME = "isa_session";

function getAuthSecret(): string {
  return process.env.AUTH_SECRET || "isa-dev-secret-change-in-production";
}

export function signSession(payload: Omit<SessionPayload, "exp">, ttlSeconds = 60 * 60 * 24 * 7): string {
  const full: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const body = Buffer.from(JSON.stringify(full)).toString("base64url");
  const sig = crypto.createHmac("sha256", getAuthSecret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verifySessionToken(token?: string | null): SessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;

  const expected = crypto.createHmac("sha256", getAuthSecret()).update(body).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getSessionFromRequest(req: NextRequest): SessionPayload | null {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function hasValidApiKey(req: NextRequest): boolean {
  const provided = req.headers.get("x-isa-api-key");
  if (!provided) return false;
  const expected = process.env.ISA_IOT_API_KEY || "isa-dev-iot-key";
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
