import crypto from "crypto";
import { readDbFile, writeDbFile } from "@/src/lib/db";
import { SessionPlan, SessionRole } from "@/src/lib/auth";

export interface StoredUser {
  userId: string;
  name: string;
  email: string;
  phone: string;
  role: SessionRole;
  plan: SessionPlan;
  passwordHash: string; // format: salt:hash (scrypt)
  createdAt: string;
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(hash, "hex");
  return derived.length === storedBuf.length && crypto.timingSafeEqual(derived, storedBuf);
}

export function getUsers(): StoredUser[] {
  return readDbFile<StoredUser[]>("users", []);
}

export function findUserByIdentifier(identifier: string): StoredUser | undefined {
  const clean = identifier.trim().toLowerCase();
  return getUsers().find(
    u =>
      (u.email && u.email.toLowerCase() === clean) ||
      (u.phone && u.phone.replace(/\s+/g, "") === clean.replace(/\s+/g, ""))
  );
}

export function registerUser(input: {
  name: string;
  email?: string;
  phone?: string;
  password?: string;
  role?: SessionRole;
}): { user?: StoredUser; error?: string } {
  const users = getUsers();
  const email = (input.email ?? "").trim().toLowerCase();
  const phone = (input.phone ?? "").trim();

  if (!email && !phone) {
    return { error: "Email or phone number is required" };
  }
  if (email && users.some(u => u.email.toLowerCase() === email)) {
    return { error: "An account with this email already exists" };
  }
  if (phone && users.some(u => u.phone && u.phone === phone)) {
    return { error: "An account with this phone number already exists" };
  }

  const user: StoredUser = {
    userId: `usr_${crypto.randomBytes(6).toString("hex")}`,
    name: input.name.trim() || "ISA User",
    email,
    phone,
    role: input.role ?? "farmer",
    plan: "free",
    passwordHash: input.password ? hashPassword(input.password) : "",
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  writeDbFile("users", users);
  return { user };
}

export function authenticateUser(identifier: string, password?: string): StoredUser | null {
  const user = findUserByIdentifier(identifier);
  if (!user) return null;
  if (user.passwordHash) {
    if (!password || !verifyPassword(password, user.passwordHash)) return null;
  }
  return user;
}

export function upgradeUserPlan(identifier: string, plan: SessionPlan): StoredUser | null {
  const users = getUsers();
  const clean = identifier.trim().toLowerCase();
  const idx = users.findIndex(
    u =>
      (u.email && u.email.toLowerCase() === clean) ||
      (u.phone && u.phone === identifier.trim()) ||
      u.userId === identifier
  );
  if (idx < 0) return null;
  users[idx] = { ...users[idx], plan };
  writeDbFile("users", users);
  return users[idx];
}
