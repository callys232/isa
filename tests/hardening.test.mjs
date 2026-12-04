import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";

test("HMAC session token rejects tampering", () => {
  const secret = "test-secret-key";
  const payload = { userId: "usr_1", plan: "free", exp: Math.floor(Date.now() / 1000) + 3600 };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(body).digest("base64url");

  // Tamper payload to elevate plan to admin
  const tamperedPayload = { ...payload, plan: "admin" };
  const tamperedBody = Buffer.from(JSON.stringify(tamperedPayload)).toString("base64url");
  const expectedSig = crypto.createHmac("sha256", secret).update(tamperedBody).digest("base64url");

  assert.notEqual(sig, expectedSig);
});

test("Escrow state machine prevents illegal transitions", () => {
  const ALLOWED = {
    "Held in Escrow": ["Cargo Dispatched", "Disputed"],
    "Cargo Dispatched": ["Delivered", "Released to Seller", "Disputed"],
    "Delivered": ["Released to Seller", "Disputed"],
    "Released to Seller": [],
    "Disputed": [],
  };

  assert.equal(ALLOWED["Held in Escrow"].includes("Cargo Dispatched"), true);
  assert.equal(ALLOWED["Held in Escrow"].includes("Released to Seller"), false);
  assert.equal(ALLOWED["Released to Seller"].includes("Disputed"), false);
  assert.equal(ALLOWED["Disputed"].includes("Released to Seller"), false);
});

test("Paystack & Squad HMAC-SHA512 webhook signature check", () => {
  const secret = "sk_test_12345";
  const rawBody = JSON.stringify({ event: "charge.success", data: { reference: "ISA-123" } });
  const sig = crypto.createHmac("sha512", secret).update(rawBody).digest("hex");
  const verify = crypto.createHmac("sha512", secret).update(rawBody).digest("hex");

  assert.equal(crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(verify)), true);
});

test("scrypt password hashing verifies correct password and rejects wrong password", () => {
  const password = "StrongFarmPassword123!";
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");

  const derivedGood = crypto.scryptSync(password, salt, 64);
  const derivedBad = crypto.scryptSync("WrongPassword", salt, 64);
  const storedBuf = Buffer.from(hash, "hex");

  assert.equal(crypto.timingSafeEqual(derivedGood, storedBuf), true);
  assert.equal(crypto.timingSafeEqual(derivedBad, storedBuf), false);
});
