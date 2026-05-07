import { describe, expect, it } from "vitest";
import { leadFormSchema, normalizePhone, sanitizePlainText } from "@/lib/lead-schema";

describe("lead form validation", () => {
  it("normalizes Russian phone numbers to E.164", () => {
    expect(normalizePhone("+7 (977) 117-38-85")).toBe("+79771173885");
    expect(normalizePhone("8 977 117 38 85")).toBe("+79771173885");
  });

  it("rejects leads without required personal data consents", () => {
    const result = leadFormSchema.safeParse({
      sourceSection: "hero",
      serviceType: "TIRE",
      phone: "+7 (977) 117-38-85",
      consentPersonalData: false,
      privacyAccepted: false,
      marketingConsent: false
    });

    expect(result.success).toBe(false);
    expect(JSON.stringify(result.error?.format())).toContain(
      "Подтвердите согласие на обработку персональных данных"
    );
    expect(JSON.stringify(result.error?.format())).toContain(
      "Подтвердите ознакомление с Политикой обработки персональных данных"
    );
  });

  it("strips html from free text fields and limits length", () => {
    expect(sanitizePlainText("<script>alert(1)</script>Замена масла")).toBe("Замена масла");
    expect(() => sanitizePlainText("x".repeat(1001), 1000)).toThrow("Максимум 1000 символов");
  });

  it("accepts a valid final CTA lead", () => {
    const result = leadFormSchema.safeParse({
      sourceSection: "final",
      serviceType: "BRAKES",
      serviceSubtype: "Тормоза",
      phone: "+7 (977) 117-38-85",
      comment: "Скрип при торможении",
      consentPersonalData: true,
      privacyAccepted: true,
      marketingConsent: false,
      cookiesConsent: "NECESSARY"
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.phone).toBe("+79771173885");
      expect(result.data.comment).toBe("Скрип при торможении");
    }
  });

  it("rejects direct API-style payloads without a concrete service subtype", () => {
    const result = leadFormSchema.safeParse({
      sourceSection: "hero",
      serviceType: "TIRE",
      phone: "+7 (977) 117-38-85",
      consentPersonalData: true,
      privacyAccepted: true,
      marketingConsent: false
    });

    expect(result.success).toBe(false);
    expect(JSON.stringify(result.error?.format())).toContain("Выберите услугу");
  });

  it("rejects arbitrary service subtype values that are not in the public form options", () => {
    const result = leadFormSchema.safeParse({
      sourceSection: "hero",
      serviceType: "TIRE",
      serviceSubtype: "<script>alert(1)</script>Секретная услуга",
      phone: "+7 (977) 117-38-85",
      consentPersonalData: true,
      privacyAccepted: true,
      marketingConsent: false
    });

    expect(result.success).toBe(false);
    expect(JSON.stringify(result.error?.format())).toContain("Выберите услугу из списка");
  });

  it("returns validation errors for overly long comments instead of throwing", () => {
    expect(() =>
      leadFormSchema.safeParse({
        sourceSection: "hero",
        serviceType: "TIRE",
        serviceSubtype: "Ремонт прокола",
        phone: "+7 (977) 117-38-85",
        comment: "x".repeat(1001),
        consentPersonalData: true,
        privacyAccepted: true,
        marketingConsent: false
      })
    ).not.toThrow();

    const result = leadFormSchema.safeParse({
      sourceSection: "hero",
      serviceType: "TIRE",
      serviceSubtype: "Ремонт прокола",
      phone: "+7 (977) 117-38-85",
      comment: "x".repeat(1001),
      consentPersonalData: true,
      privacyAccepted: true,
      marketingConsent: false
    });

    expect(result.success).toBe(false);
    expect(JSON.stringify(result.error?.format())).toContain("Максимум 1000 символов");
  });
});
