import { createCipheriv, createHash, randomBytes } from "node:crypto";

function canTrustProxyHeaders(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.TRUST_PROXY_HEADERS === "true";
}

function normalizeIpHeader(value: string | null): string | null {
  const ip = value?.split(",")[0]?.trim();
  if (!ip || ip.length > 64 || !/^[a-f0-9:.]+$/i.test(ip)) {
    return null;
  }

  return ip;
}

export function getClientIp(headers: Headers): string {
  if (!canTrustProxyHeaders()) {
    return "unknown";
  }

  return normalizeIpHeader(headers.get("x-real-ip")) || normalizeIpHeader(headers.get("x-forwarded-for")) || "unknown";
}

export function rateLimitKeyFromIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex");
}

export function encryptIpIfConfigured(ip: string): string | null {
  const key = process.env.IP_ENCRYPTION_KEY;
  if (!key || ip === "unknown") {
    return null;
  }

  const material = createHash("sha256").update(key).digest();
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", material, iv);
  const encrypted = Buffer.concat([cipher.update(ip, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();

  return Buffer.concat([iv, tag, encrypted]).toString("base64url");
}
