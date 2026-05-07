import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { verifySmartCaptcha } from "@/lib/captcha";
import { versions } from "@/lib/constants";
import { encryptIpIfConfigured, getClientIp, rateLimitKeyFromIp } from "@/lib/ip";
import {
  leadFormSchema,
  parseBooleanFormValue,
  parseCookiesConsent,
  sanitizePlainText
} from "@/lib/lead-schema";
import { saveLeadPhoto } from "@/lib/photo-storage";
import { checkRateLimit } from "@/lib/rate-limit";
import { isLeadEmailConfigured, sendLeadEmail } from "@/lib/notify";

export const runtime = "nodejs";

const maxLeadRequestSize = 6 * 1024 * 1024;
const allowedLeadContentTypes = new Set(["multipart/form-data", "application/x-www-form-urlencoded"]);

function formValue(formData: FormData, key: string): string | undefined {
  const value = formData.get(key);
  return typeof value === "string" ? value : undefined;
}

function getBaseContentType(value: string | null): string {
  return value?.split(";")[0]?.trim().toLowerCase() || "";
}

function safeError(error: unknown): string {
  return error instanceof Error ? error.name : "UnknownError";
}

function safeHeaderText(value: string | null, maxLength: number): string | null {
  if (!value) {
    return null;
  }

  return sanitizePlainText(value.slice(0, maxLength), maxLength) || null;
}

function getSourcePage(referrer: string | null): string {
  if (!referrer) {
    return "/";
  }

  try {
    const url = new URL(referrer);
    return sanitizePlainText(url.pathname || "/", 200) || "/";
  } catch {
    return "/";
  }
}

function getUtmValue(referrer: string | null, name: string): string | null {
  if (!referrer) {
    return null;
  }

  try {
    const value = new URL(referrer).searchParams.get(name);
    return value ? sanitizePlainText(value.slice(0, 120), 120) : null;
  } catch {
    return null;
  }
}

async function markNotificationFailure(
  prisma: ReturnType<typeof getPrisma>,
  leadId: string,
  notificationId: string,
  errorName: string
) {
  try {
    const now = new Date();
    await prisma.$transaction([
      prisma.lead.update({
        where: { id: leadId },
        data: {
          notificationStatus: "FAILED",
          notificationAttempts: { increment: 1 },
          notificationErrorAt: now,
          lastNotificationChannel: "EMAIL"
        }
      }),
      prisma.leadNotification.update({
        where: { id: notificationId },
        data: {
          status: "FAILED",
          attempts: { increment: 1 },
          lastErrorAt: now,
          lastError: errorName
        }
      }),
      prisma.leadEvent.create({
        data: {
          leadId,
          type: "NOTIFICATION_FAILED",
          actor: "system",
          note: errorName
        }
      })
    ]);
  } catch (error) {
    console.error("lead_notification_status_update_failed", { error: safeError(error), leadId });
  }
}

async function markNotificationSent(prisma: ReturnType<typeof getPrisma>, leadId: string, notificationId: string) {
  try {
    await prisma.$transaction([
      prisma.lead.update({
        where: { id: leadId },
        data: {
          notificationStatus: "SENT",
          notificationAttempts: { increment: 1 },
          lastNotificationChannel: "EMAIL"
        }
      }),
      prisma.leadNotification.update({
        where: { id: notificationId },
        data: {
          status: "SENT",
          attempts: { increment: 1 }
        }
      }),
      prisma.leadEvent.create({
        data: {
          leadId,
          type: "NOTIFICATION_SENT",
          actor: "system",
          note: "EMAIL"
        }
      })
    ]);
  } catch (error) {
    console.error("lead_notification_status_update_failed", { error: safeError(error), leadId });
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const limitKey = rateLimitKeyFromIp(ip);

  if (!checkRateLimit(limitKey)) {
    return NextResponse.json(
      { ok: false, message: "Слишком много заявок. Попробуйте позже или позвоните нам." },
      { status: 429 }
    );
  }

  const contentType = getBaseContentType(request.headers.get("content-type"));
  if (!allowedLeadContentTypes.has(contentType)) {
    return NextResponse.json({ ok: false, message: "Некорректный формат данных формы" }, { status: 415 });
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > maxLeadRequestSize) {
    return NextResponse.json(
      { ok: false, message: "Заявка слишком большая. Уменьшите вложение или отправьте заявку без фото." },
      { status: 413 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, message: "Некорректные данные формы" }, { status: 400 });
  }

  if (formValue(formData, "company")) {
    return NextResponse.json({ ok: true, message: "Заявка отправлена. Мы свяжемся с вами, уточним задачу и подтвердим время записи" });
  }

  const captchaToken = formValue(formData, "smart-token") || formValue(formData, "captchaToken");
  const captchaOk = await verifySmartCaptcha(captchaToken, ip);
  if (!captchaOk) {
    return NextResponse.json(
      { ok: false, message: "Проверка антиспама не пройдена. Попробуйте ещё раз." },
      { status: 403 }
    );
  }

  let photoUrl: string | null = null;
  try {
    const photo = formData.get("photo");
    photoUrl = photo instanceof File ? await saveLeadPhoto(photo) : null;
  } catch (error) {
    return NextResponse.json(
      { ok: false, message: error instanceof Error ? error.message : "Не удалось обработать фото" },
      { status: 400 }
    );
  }

  const rawCookieConsent =
    formValue(formData, "cookiesConsent") ||
    request.headers
      .get("cookie")
      ?.split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith("ns1_cookie_consent="))
      ?.split("=")[1];

  const parsed = leadFormSchema.safeParse({
    sourceSection: formValue(formData, "sourceSection"),
    serviceType: formValue(formData, "serviceType"),
    serviceSubtype: formValue(formData, "serviceSubtype"),
    name: formValue(formData, "name"),
    phone: formValue(formData, "phone"),
    carMakeModel: formValue(formData, "carMakeModel"),
    wheelSize: formValue(formData, "wheelSize"),
    preferredDateTime: formValue(formData, "preferredDateTime"),
    comment: formValue(formData, "comment"),
    photoUrl: photoUrl ?? undefined,
    captchaToken,
    cookiesConsent: parseCookiesConsent(rawCookieConsent),
    consentPersonalData: parseBooleanFormValue(formData.get("consentPersonalData")),
    privacyAccepted: parseBooleanFormValue(formData.get("privacyAccepted")),
    marketingConsent: parseBooleanFormValue(formData.get("marketingConsent"))
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Проверьте поля формы",
        errors: parsed.error.flatten().fieldErrors
      },
      { status: 400 }
    );
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      {
        ok: false,
        message: "Заявку не удалось отправить. Позвоните нам по номеру +7 (977) 117-38-85 или попробуйте ещё раз."
      },
      { status: 503 }
    );
  }

  const data = parsed.data;
  const userAgent = safeHeaderText(request.headers.get("user-agent"), 500);
  const referrer = safeHeaderText(request.headers.get("referer"), 400);
  const sourcePage = getSourcePage(referrer);
  const consentTimestamp = new Date();
  const emailEnabled = isLeadEmailConfigured();

  try {
    const prisma = getPrisma();
    const lead = await prisma.lead.create({
      data: {
        sourcePage,
        sourceSection: data.sourceSection,
        serviceType: data.serviceType,
        serviceSubtype: data.serviceSubtype,
        name: data.name,
        phone: data.phone,
        normalizedPhone: data.phone,
        carMakeModel: data.carMakeModel,
        wheelSize: data.wheelSize,
        preferredDateTime: data.preferredDateTime,
        comment: data.comment ? sanitizePlainText(data.comment, 1000) : null,
        photoUrl: data.photoUrl,
        utmSource: getUtmValue(referrer, "utm_source"),
        utmMedium: getUtmValue(referrer, "utm_medium"),
        utmCampaign: getUtmValue(referrer, "utm_campaign"),
        utmContent: getUtmValue(referrer, "utm_content"),
        utmTerm: getUtmValue(referrer, "utm_term"),
        referrer,
        consentPersonalData: data.consentPersonalData,
        consentPersonalDataVersion: versions.consent,
        consentPersonalDataAt: consentTimestamp,
        privacyAccepted: data.privacyAccepted,
        privacyVersion: versions.privacy,
        privacyAcceptedAt: consentTimestamp,
        marketingConsent: data.marketingConsent,
        marketingConsentAt: data.marketingConsent ? consentTimestamp : null,
        cookiesConsent: data.cookiesConsent,
        cookiePolicyVersion: versions.cookies,
        captchaVerified: true,
        honeypotFilled: false,
        ipAddressEncrypted: encryptIpIfConfigured(ip),
        userAgent,
        notificationStatus: emailEnabled ? "PENDING" : "DISABLED",
        notificationAttempts: 0,
        lastNotificationChannel: emailEnabled ? "EMAIL" : null,
        events: {
          create: {
            type: "CREATED",
            actor: "system",
            note: `${data.sourceSection}:${data.serviceType}:${data.serviceSubtype}`
          }
        },
        notifications: {
          create: {
            channel: "EMAIL",
            status: emailEnabled ? "PENDING" : "DISABLED",
            lastError: emailEnabled ? null : "SMTP_NOT_CONFIGURED"
          }
        }
      },
      include: {
        notifications: {
          select: {
            id: true,
            channel: true
          },
          take: 1
        }
      }
    });

    const notification = lead.notifications[0];
    if (emailEnabled && notification) {
      try {
        await sendLeadEmail({
          ...data,
          id: lead.id,
          createdAt: lead.createdAt
        });
        await markNotificationSent(prisma, lead.id, notification.id);
      } catch (error) {
        const errorName = safeError(error);
        console.error("lead_notification_failed", { error: errorName, leadId: lead.id });
        await markNotificationFailure(prisma, lead.id, notification.id, errorName);
      }
    }

    return NextResponse.json({
      ok: true,
      id: lead.id,
      message: "Заявка отправлена. Мы свяжемся с вами, уточним задачу и подтвердим время записи"
    });
  } catch (error) {
    console.error("lead_create_failed", { error: safeError(error) });
    return NextResponse.json(
      {
        ok: false,
        message: "Заявку не удалось отправить. Позвоните нам по номеру +7 (977) 117-38-85 или попробуйте ещё раз"
      },
      { status: 500 }
    );
  }
}
