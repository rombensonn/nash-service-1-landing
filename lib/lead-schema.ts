import { z } from "zod";

export const sourceSectionSchema = z.enum(["hero", "tire", "service", "final"]);
export const serviceTypeSchema = z.enum([
  "TIRE",
  "AUTO_SERVICE",
  "DIAGNOSTICS",
  "OIL_CHANGE",
  "BRAKES",
  "WHEELS",
  "BODY_REPAIR",
  "OTHER"
]);
export const cookiesConsentSchema = z.enum(["NECESSARY", "ANALYTICS", "ALL"]);
export const allowedServiceSubtypes = [
  "Автосервис",
  "Алмазная проточка",
  "Балансировка",
  "Выхлопная система",
  "Диагностика ходовой",
  "Диски",
  "Другое",
  "Замена масла",
  "Переобувка",
  "Пока не знаю, нужна консультация",
  "Подвеска",
  "Покраска дисков",
  "Ремонт прокола",
  "Ремонт/покраска дисков",
  "Ремонт/правка дисков",
  "Стук/скрип/вибрация",
  "Тормоза",
  "Тормоза/колодки/диски",
  "Хранение шин",
  "Шиномонтаж",
  "Автоэлектрика"
] as const;

export type LeadFormInput = z.infer<typeof leadFormSchema>;
export type ServiceType = z.infer<typeof serviceTypeSchema>;
export type SourceSection = z.infer<typeof sourceSectionSchema>;
export type CookiesConsent = z.infer<typeof cookiesConsentSchema>;

function stripUnsafeText(value: string): string {
  return value
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function sanitizePlainText(value: string, maxLength = 1000): string {
  const cleaned = stripUnsafeText(value);

  if (cleaned.length > maxLength) {
    throw new Error(`Максимум ${maxLength} символов`);
  }

  return cleaned;
}

function optionalCleanString(maxLength: number) {
  return z.preprocess((value) => {
    if (typeof value !== "string") {
      return undefined;
    }

    const cleaned = stripUnsafeText(value);
    return cleaned.length > 0 ? cleaned : undefined;
  }, z.string().max(maxLength, `Максимум ${maxLength} символов`).optional());
}

function requiredCleanString(maxLength: number, message: string) {
  return z.preprocess((value) => {
    if (typeof value !== "string") {
      return "";
    }

    return stripUnsafeText(value);
  }, z.string().min(1, message).max(maxLength, `Максимум ${maxLength} символов`));
}

export function normalizePhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  const normalized = digits.length === 11 && digits.startsWith("8")
    ? `7${digits.slice(1)}`
    : digits.length === 10
      ? `7${digits}`
      : digits;

  if (normalized.length !== 11 || !normalized.startsWith("7")) {
    throw new Error("Укажите телефон, чтобы мы могли подтвердить запись");
  }

  return `+${normalized}`;
}

const phoneSchema = z.preprocess((value) => {
  if (typeof value !== "string") {
    return "";
  }

  try {
    return normalizePhone(value);
  } catch {
    return "";
  }
}, z.string().regex(/^\+7\d{10}$/, "Укажите телефон, чтобы мы могли подтвердить запись"));

export const leadFormSchema = z.object({
  sourceSection: sourceSectionSchema,
  serviceType: serviceTypeSchema,
  serviceSubtype: requiredCleanString(120, "Выберите услугу").refine(
    (value) => allowedServiceSubtypes.includes(value as (typeof allowedServiceSubtypes)[number]),
    "Выберите услугу из списка"
  ),
  name: optionalCleanString(80),
  phone: phoneSchema,
  carMakeModel: optionalCleanString(120),
  wheelSize: optionalCleanString(60),
  preferredDateTime: optionalCleanString(120),
  comment: optionalCleanString(1000),
  photoUrl: z.string().max(400).optional(),
  captchaToken: z.string().max(4000).optional(),
  cookiesConsent: cookiesConsentSchema.optional(),
  consentPersonalData: z.literal(true, {
    error: "Подтвердите согласие на обработку персональных данных"
  }),
  privacyAccepted: z.literal(true, {
    error: "Подтвердите ознакомление с Политикой обработки персональных данных"
  }),
  marketingConsent: z.boolean().default(false)
});

export function parseBooleanFormValue(value: FormDataEntryValue | null): boolean {
  return value === "true" || value === "on" || value === "1";
}

export function parseCookiesConsent(value: string | undefined | null): CookiesConsent | undefined {
  if (!value) {
    return undefined;
  }

  const normalized = value.toUpperCase();
  if (normalized === "NECESSARY" || normalized === "ANALYTICS" || normalized === "ALL") {
    return normalized;
  }

  return undefined;
}
