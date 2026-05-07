import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { verifySmartCaptcha } from "@/lib/captcha";
import { leadFormSchema } from "@/lib/lead-schema";

const constants = readFileSync("lib/constants.ts", "utf8");
const privacy = readFileSync("app/privacy/page.tsx", "utf8");
const consent = readFileSync("app/consent/page.tsx", "utf8");
const cookies = readFileSync("app/cookies/page.tsx", "utf8");
const leadRoute = readFileSync("app/api/lead/route.ts", "utf8");
const prismaSchema = readFileSync("prisma/schema.prisma", "utf8");
const leadForm = readFileSync("components/LeadForm.tsx", "utf8");

describe("production stabilization", () => {
  it("keeps the concrete selected service subtype in validated lead data", () => {
    const result = leadFormSchema.safeParse({
      sourceSection: "tire",
      serviceType: "TIRE",
      serviceSubtype: "Ремонт прокола",
      phone: "+7 (977) 117-38-85",
      consentPersonalData: true,
      privacyAccepted: true,
      marketingConsent: false
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.serviceSubtype).toBe("Ремонт прокола");
    }
  });

  it("has database storage for serviceSubtype and sends it from the form", () => {
    expect(prismaSchema).toContain("serviceSubtype");
    expect(leadForm).toContain('name="serviceSubtype"');
  });

  it("stores the cookie policy version with leads for consent evidence", () => {
    expect(prismaSchema).toContain("cookiePolicyVersion");
    expect(leadRoute).toContain("cookiePolicyVersion: versions.cookies");
  });

  it("does not leave example.ru or bracketed legal placeholders in public metadata/pages", () => {
    expect(constants).not.toContain("https://example.ru");
    for (const file of [privacy, consent, cookies]) {
      expect(file).not.toContain("[ИП/ООО");
      expect(file).not.toContain("[указать e-mail владельца]");
    }
  });

  it("fails SmartCaptcha closed in production when server key is absent", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SMARTCAPTCHA_SERVER_KEY", "");

    await expect(verifySmartCaptcha(undefined, "127.0.0.1")).resolves.toBe(false);

    vi.unstubAllEnvs();
  });

  it("handles notification errors separately from lead creation", () => {
    expect(leadRoute).toContain("lead_notification_failed");
    expect(leadRoute).toContain("await sendLeadEmail");
    expect(leadRoute).toContain("markNotificationFailure");
  });
});
