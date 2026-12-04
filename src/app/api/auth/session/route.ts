import { NextRequest, NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  SessionRole,
  getSessionFromRequest,
  signSession,
} from "@/src/lib/auth";
import {
  authenticateUser,
  findUserByIdentifier,
  registerUser,
} from "@/src/lib/userStore";

export async function GET(req: NextRequest) {
  const session = getSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ authenticated: false, session: null });
  }
  const dbUser = findUserByIdentifier(session.email || session.phone);
  const hydrated = dbUser ? { ...session, plan: dbUser.plan, role: dbUser.role } : session;
  return NextResponse.json({ authenticated: true, session: hydrated });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      action?: "register" | "login" | "demo" | "role_switch";
      name?: string;
      email?: string;
      phone?: string;
      password?: string;
      role?: SessionRole;
    };

    const action = body.action ?? "demo";
    const existing = getSessionFromRequest(req);

    let sessionPayload: {
      userId: string;
      name: string;
      email: string;
      phone: string;
      role: SessionRole;
      plan: "free" | "premium" | "admin";
    };

    if (action === "register") {
      const reg = registerUser({
        name: body.name ?? "ISA User",
        email: body.email,
        phone: body.phone,
        password: body.password,
        role: body.role ?? "farmer",
      });
      if (reg.error || !reg.user) {
        return NextResponse.json({ ok: false, error: reg.error }, { status: 409 });
      }
      sessionPayload = {
        userId: reg.user.userId,
        name: reg.user.name,
        email: reg.user.email,
        phone: reg.user.phone,
        role: reg.user.role,
        plan: reg.user.plan,
      };
    } else if (action === "login") {
      const identifier = body.email || body.phone || "";
      const user = authenticateUser(identifier, body.password);
      if (!user) {
        return NextResponse.json({ ok: false, error: "Invalid credentials" }, { status: 401 });
      }
      sessionPayload = {
        userId: user.userId,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        plan: user.plan,
      };
    } else if (action === "role_switch" && existing) {
      sessionPayload = {
        userId: existing.userId,
        name: existing.name,
        email: existing.email,
        phone: existing.phone,
        role: body.role ?? existing.role,
        plan: existing.plan,
      };
    } else {
      // Restricted demo session — never grants premium or admin
      sessionPayload = {
        userId: "demo-farmer",
        name: body.name ?? "Demo Farmer",
        email: body.email ?? "",
        phone: body.phone ?? "",
        role: body.role ?? "farmer",
        plan: "free",
      };
    }

    const token = signSession(sessionPayload);
    const res = NextResponse.json({ ok: true, session: sessionPayload });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid session payload" }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE_NAME);
  return res;
}
