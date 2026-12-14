import crypto from "crypto";
import { cookies } from "next/headers";

export const CMS_COOKIE_NAME = "sum_cms_session";

function getAdminPassword(): string {
  return process.env.CMS_ADMIN_PASSWORD || "StepUp@2026";
}

function getSigningSecret(): string {
  return (
    process.env.CMS_SESSION_SECRET ||
    process.env.CMS_ADMIN_PASSWORD ||
    "step-up-marketing-cms-secret-key"
  );
}

export function verifyPassword(input: string): boolean {
  const expected = getAdminPassword();
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createSessionToken(): string {
  const expiresAt = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const payload = `admin:${expiresAt}`;
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}:${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(":");
  if (parts.length !== 3) return false;
  const [role, expStr, sig] = parts;
  if (role !== "admin") return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(`${role}:${expStr}`)
    .digest("hex");

  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function isCmsAuthenticated(): boolean {
  const cookieStore = cookies();
  const token = cookieStore.get(CMS_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
