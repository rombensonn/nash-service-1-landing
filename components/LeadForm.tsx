"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { SmartCaptcha } from "@/components/SmartCaptcha";
import { consentText, marketingText, privacyText } from "@/lib/constants";
import { trackGoal } from "@/lib/analytics";

type FormVariant = "hero" | "tire" | "service" | "final";

type LeadFormProps = {
  variant: FormVariant;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  buttonText: string;
  goal: string;
  defaultService?: string;
};

const serviceOptionsByVariant: Record<FormVariant, Array<[string, string]>> = {
  hero: [
    ["Шиномонтаж", "TIRE"],
    ["Балансировка", "TIRE"],
    ["Ремонт прокола", "TIRE"],
    ["Хранение шин", "TIRE"],
    ["Диагностика ходовой", "DIAGNOSTICS"],
    ["Тормоза/колодки/диски", "BRAKES"],
    ["Замена масла", "OIL_CHANGE"],
    ["Другое", "OTHER"]
  ],
  tire: [
    ["Переобувка", "TIRE"],
    ["Балансировка", "TIRE"],
    ["Ремонт прокола", "TIRE"],
    ["Хранение шин", "TIRE"],
    ["Ремонт/правка дисков", "WHEELS"],
    ["Покраска дисков", "WHEELS"],
    ["Алмазная проточка", "WHEELS"],
    ["Другое", "OTHER"]
  ],
  service: [
    ["Диагностика ходовой", "DIAGNOSTICS"],
    ["Замена масла", "OIL_CHANGE"],
    ["Тормоза", "BRAKES"],
    ["Стук/скрип/вибрация", "DIAGNOSTICS"],
    ["Подвеска", "DIAGNOSTICS"],
    ["Выхлопная система", "AUTO_SERVICE"],
    ["Автоэлектрика", "AUTO_SERVICE"],
    ["Диски", "WHEELS"],
    ["Другое", "OTHER"]
  ],
  final: [
    ["Шиномонтаж", "TIRE"],
    ["Автосервис", "AUTO_SERVICE"],
    ["Пока не знаю, нужна консультация", "OTHER"]
  ]
};

const defaultSubtitles: Partial<Record<FormVariant, string>> = {
  hero: "Оставьте телефон — администратор уточнит задачу и предложит удобное время",
  tire: "Напишите, что нужно с колёсами — подберём время и подтвердим запись",
  service: "Коротко опишите симптом — подскажем, с чего начать",
  final: "Выберите направление — администратор свяжется и подтвердит запись"
};

function serviceOptionKey([label, value]: [string, string]): string {
  return `${value}::${label}`;
}

function formatPhoneInput(value: string): string {
  const digits = value.replace(/\D/g, "");
  const withoutCountry = digits.startsWith("8")
    ? digits.slice(1)
    : digits.startsWith("7")
      ? digits.slice(1)
      : digits;
  const local = withoutCountry.slice(0, 10);
  const parts = [
    local.slice(0, 3),
    local.slice(3, 6),
    local.slice(6, 8),
    local.slice(8, 10)
  ];

  let result = "+7";
  if (parts[0]) result += ` (${parts[0]}`;
  if (parts[0]?.length === 3) result += ")";
  if (parts[1]) result += ` ${parts[1]}`;
  if (parts[2]) result += `-${parts[2]}`;
  if (parts[3]) result += `-${parts[3]}`;
  return result;
}

function readCookieConsent(): string {
  if (typeof document === "undefined") {
    return "";
  }

  const raw = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith("ns1_cookie_consent="));
  return raw?.split("=")[1] || "";
}

export function LeadForm({
  variant,
  title,
  subtitle,
  compact = false,
  buttonText,
  goal,
  defaultService
}: LeadFormProps) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [phone, setPhone] = useState("+7 ");
  const [consent, setConsent] = useState(false);
  const [privacy, setPrivacy] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [captchaActive, setCaptchaActive] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const options = serviceOptionsByVariant[variant];
  const initialOption = options.find(([, value]) => value === defaultService) || options[0];
  const [selectedServiceKey, setSelectedServiceKey] = useState(serviceOptionKey(initialOption));
  const selectedOption = options.find((option) => serviceOptionKey(option) === selectedServiceKey) || initialOption;
  const serviceType = selectedOption[1];
  const serviceSubtype = selectedOption[0];

  const sourceSection = variant;
  const isStaticPreview = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";
  const disabled = status === "loading";
  const displayedSubtitle = subtitle ?? defaultSubtitles[variant];

  const generatedId = useId().replaceAll(":", "");
  const formId = `lead-${variant}-${generatedId}`;
  const serviceErrorId = `${formId}-service-error`;
  const phoneErrorId = `${formId}-phone-error`;
  const commentErrorId = `${formId}-comment-error`;
  const carErrorId = `${formId}-car-error`;
  const wheelSizeErrorId = `${formId}-wheel-size-error`;
  const timeErrorId = `${formId}-time-error`;
  const consentErrorId = `${formId}-consent-error`;
  const privacyErrorId = `${formId}-privacy-error`;
  const submitHintId = `${formId}-submit-hint`;
  const serviceError = fieldErrors.serviceType || fieldErrors.serviceSubtype;

  const activateCaptcha = () => {
    setCaptchaActive(true);
  };

  const clearFieldError = (...keys: string[]) => {
    setFieldErrors((current) => {
      if (!keys.some((key) => current[key])) {
        return current;
      }

      const next = { ...current };
      for (const key of keys) {
        delete next[key];
      }
      return next;
    });
  };

  useEffect(() => {
    if (!Object.keys(fieldErrors).length) {
      return;
    }

    window.requestAnimationFrame(() => {
      const firstInvalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalid?.scrollIntoView({ behavior: "smooth", block: "center" });
      firstInvalid?.focus({ preventScroll: true });
    });
  }, [fieldErrors]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setMessage("");

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 11) {
      setFieldErrors({ phone: ["Укажите телефон, чтобы мы могли подтвердить запись"] });
      return;
    }

    if (!consent) {
      setFieldErrors({ consentPersonalData: ["Подтвердите согласие на обработку персональных данных"] });
      return;
    }

    if (!privacy) {
      setFieldErrors({ privacyAccepted: ["Подтвердите ознакомление с Политикой обработки персональных данных"] });
      return;
    }

    if (isStaticPreview) {
      setStatus("error");
      setMessage(
        "Это публичная GitHub Pages-версия для просмотра сайта. Отправка заявок работает в серверной версии; для записи позвоните по номеру +7 (977) 117-38-85."
      );
      return;
    }

    const form = event.currentTarget;
    const fileInput = form.elements.namedItem("photo") as HTMLInputElement | null;
    const file = fileInput?.files?.[0];
    if (file) {
      const allowed = ["image/jpeg", "image/png", "image/webp"];
      if (!allowed.includes(file.type)) {
        setFieldErrors({ photo: ["Можно прикрепить только jpg, jpeg, png или webp"] });
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setFieldErrors({ photo: ["Фото должно быть не больше 5 МБ"] });
        return;
      }
    }

    const formData = new FormData(form);
    formData.set("phone", phone);
    formData.set("sourceSection", sourceSection);
    formData.set("serviceType", serviceType);
    formData.set("serviceSubtype", serviceSubtype);
    formData.set("consentPersonalData", String(consent));
    formData.set("privacyAccepted", String(privacy));
    formData.set("marketingConsent", String(marketing));
    formData.set("cookiesConsent", readCookieConsent());

    setStatus("loading");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        body: formData
      });
      const payload = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: Record<string, string[]>;
      };

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setMessage(
          payload.message ||
            "Заявку не удалось отправить. Позвоните нам по номеру +7 (977) 117-38-85 или попробуйте ещё раз"
        );
        setFieldErrors(payload.errors || {});
        return;
      }

      trackGoal(goal);
      setStatus("success");
      setMessage(
        payload.message ||
          "Заявка отправлена. Мы свяжемся с вами, уточним задачу и подтвердим время записи"
      );
      form.reset();
      setPhone("+7 ");
      setSelectedServiceKey(serviceOptionKey(initialOption));
      setConsent(false);
      setPrivacy(false);
      setMarketing(false);
    } catch {
      setStatus("error");
      setMessage("Заявку не удалось отправить. Позвоните нам по номеру +7 (977) 117-38-85 или попробуйте ещё раз");
    }
  }

  return (
    <form
      ref={formRef}
      id={formId}
      className={`form-shell ${compact ? "p-4 pt-6 sm:p-5 sm:pt-7" : "p-5 pt-7 sm:p-6 sm:pt-8"} space-y-4`}
      onFocusCapture={activateCaptcha}
      onPointerDown={activateCaptcha}
      onSubmit={submit}
      noValidate
    >
      <input type="hidden" name="sourceSection" value={sourceSection} />
      <input type="hidden" name="serviceType" value={serviceType} />
      <input type="hidden" name="serviceSubtype" value={serviceSubtype} />
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {title || displayedSubtitle ? (
        <div>
          {title ? <p className="text-xl font-extrabold leading-7 text-slate-950">{title}</p> : null}
          {displayedSubtitle ? <p className="mt-2 text-sm leading-6 text-slate-600">{displayedSubtitle}</p> : null}
        </div>
      ) : null}

      <div className={variant === "hero" ? "grid gap-4 sm:grid-cols-2" : "space-y-4"}>
        <div>
          <label className="label" htmlFor={`${formId}-phone`}>
            Телефон <span aria-hidden="true">*</span>
            <span className="sr-only"> обязательное поле</span>
          </label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            className="input-field"
            value={phone}
            placeholder="+7 (___) ___-__-__"
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? phoneErrorId : undefined}
            onChange={(event) => {
              setPhone(formatPhoneInput(event.target.value));
              clearFieldError("phone");
            }}
          />
          {fieldErrors.phone ? <p id={phoneErrorId} className="error-text">{fieldErrors.phone[0]}</p> : null}
        </div>

        <div>
          <label className="label" htmlFor={`${formId}-service`}>
            {variant === "hero"
              ? "Что нужно сделать?"
              : variant === "service"
                ? "Что беспокоит?"
                : variant === "final"
                  ? "Направление"
                  : "Что нужно?"}{" "}
            <span aria-hidden="true">*</span>
            <span className="sr-only"> обязательное поле</span>
          </label>
          <select
            id={`${formId}-service`}
            name="serviceChoice"
            className="input-field"
            required
            value={selectedServiceKey}
            aria-invalid={Boolean(serviceError)}
            aria-describedby={serviceError ? serviceErrorId : undefined}
            onChange={(event) => {
              setSelectedServiceKey(event.target.value);
              clearFieldError("serviceType", "serviceSubtype");
            }}
          >
            {options.map((option) => {
              const [label, value] = option;
              return (
                <option key={`${label}-${value}`} value={serviceOptionKey(option)}>
                  {label}
                </option>
              );
            })}
          </select>
          {serviceError ? <p id={serviceErrorId} className="error-text">{serviceError[0]}</p> : null}
        </div>
      </div>

      {variant === "hero" ? (
        <div>
          <label className="label" htmlFor={`${formId}-comment`}>
            Комментарий <span className="font-medium text-slate-500">необязательно</span>
          </label>
          <textarea
            id={`${formId}-comment`}
            name="comment"
            className="input-field min-h-20"
            maxLength={1000}
            placeholder="Например: R17, спускает колесо или появился стук справа"
            aria-invalid={Boolean(fieldErrors.comment)}
            aria-describedby={fieldErrors.comment ? commentErrorId : undefined}
            onChange={() => clearFieldError("comment")}
          />
          {fieldErrors.comment ? <p id={commentErrorId} className="error-text">{fieldErrors.comment[0]}</p> : null}
        </div>
      ) : null}

      {variant === "tire" ? (
        <>
          <div>
            <label className="label" htmlFor={`${formId}-time`}>
              Удобная дата/время <span className="font-medium text-slate-500">необязательно</span>
            </label>
            <input
              id={`${formId}-time`}
              name="preferredDateTime"
              className="input-field"
              placeholder="Например: завтра после 18:00 или в субботу утром"
              maxLength={120}
              aria-invalid={Boolean(fieldErrors.preferredDateTime)}
              aria-describedby={fieldErrors.preferredDateTime ? timeErrorId : undefined}
              onChange={() => clearFieldError("preferredDateTime")}
            />
            {fieldErrors.preferredDateTime ? <p id={timeErrorId} className="error-text">{fieldErrors.preferredDateTime[0]}</p> : null}
          </div>
          <div>
            <label className="label" htmlFor={`${formId}-wheel-size`}>
              Размер колёс <span className="font-medium text-slate-500">необязательно</span>
            </label>
            <input
              id={`${formId}-wheel-size`}
              name="wheelSize"
              className="input-field"
              placeholder="Например: R16 или 205/55 R16"
              maxLength={60}
              aria-invalid={Boolean(fieldErrors.wheelSize)}
              aria-describedby={fieldErrors.wheelSize ? wheelSizeErrorId : undefined}
              onChange={() => clearFieldError("wheelSize")}
            />
            {fieldErrors.wheelSize ? <p id={wheelSizeErrorId} className="error-text">{fieldErrors.wheelSize[0]}</p> : null}
          </div>
          <div>
            <label className="label" htmlFor={`${formId}-comment`}>
              Комментарий <span className="font-medium text-slate-500">необязательно</span>
            </label>
            <textarea
              id={`${formId}-comment`}
              name="comment"
              className="input-field min-h-24"
              maxLength={1000}
              placeholder="Например: переобувка R16, нужна балансировка или хранение шин"
              aria-invalid={Boolean(fieldErrors.comment)}
              aria-describedby={fieldErrors.comment ? commentErrorId : undefined}
              onChange={() => clearFieldError("comment")}
            />
            {fieldErrors.comment ? <p id={commentErrorId} className="error-text">{fieldErrors.comment[0]}</p> : null}
          </div>
        </>
      ) : null}

      {variant === "service" ? (
        <>
          <div>
            <label className="label" htmlFor={`${formId}-service-comment`}>
              Комментарий <span className="font-medium text-slate-500">необязательно</span>
            </label>
            <textarea
              id={`${formId}-service-comment`}
              name="comment"
              className="input-field min-h-24"
              maxLength={1000}
              placeholder="Например: стук справа спереди, скрип при торможении, нужна замена масла"
              aria-invalid={Boolean(fieldErrors.comment)}
              aria-describedby={fieldErrors.comment ? commentErrorId : undefined}
              onChange={() => clearFieldError("comment")}
            />
            {fieldErrors.comment ? <p id={commentErrorId} className="error-text">{fieldErrors.comment[0]}</p> : null}
          </div>
          <div>
            <label className="label" htmlFor={`${formId}-car`}>
              Марка и модель авто <span className="font-medium text-slate-500">необязательно</span>
            </label>
            <input
              id={`${formId}-car`}
              name="carMakeModel"
              className="input-field"
              placeholder="Например: Kia Rio"
              maxLength={120}
              aria-invalid={Boolean(fieldErrors.carMakeModel)}
              aria-describedby={fieldErrors.carMakeModel ? carErrorId : undefined}
              onChange={() => clearFieldError("carMakeModel")}
            />
            {fieldErrors.carMakeModel ? <p id={carErrorId} className="error-text">{fieldErrors.carMakeModel[0]}</p> : null}
          </div>
          <div>
            <label className="label" htmlFor={`${formId}-time`}>
              Удобная дата/время <span className="font-medium text-slate-500">необязательно</span>
            </label>
            <input
              id={`${formId}-time`}
              name="preferredDateTime"
              className="input-field"
              placeholder="Например: завтра после 18:00 или в субботу утром"
              maxLength={120}
              aria-invalid={Boolean(fieldErrors.preferredDateTime)}
              aria-describedby={fieldErrors.preferredDateTime ? timeErrorId : undefined}
              onChange={() => clearFieldError("preferredDateTime")}
            />
            {fieldErrors.preferredDateTime ? <p id={timeErrorId} className="error-text">{fieldErrors.preferredDateTime[0]}</p> : null}
          </div>
        </>
      ) : null}

      {variant === "final" ? (
        <div>
          <label className="label" htmlFor={`${formId}-comment`}>
            Комментарий <span className="font-medium text-slate-500">необязательно</span>
          </label>
          <textarea
              id={`${formId}-comment`}
              name="comment"
              className="input-field min-h-24"
              maxLength={1000}
              placeholder="Например: хочу записаться на диагностику, шиномонтаж или замену масла"
              aria-invalid={Boolean(fieldErrors.comment)}
              aria-describedby={fieldErrors.comment ? commentErrorId : undefined}
              onChange={() => clearFieldError("comment")}
            />
          {fieldErrors.comment ? <p id={commentErrorId} className="error-text">{fieldErrors.comment[0]}</p> : null}
        </div>
      ) : null}

      <SmartCaptcha siteKey={process.env.NEXT_PUBLIC_SMARTCAPTCHA_SITE_KEY} active={captchaActive} />

      <fieldset className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/80 p-4">
        <legend className="sr-only">Согласия на обработку данных</legend>
        <label className="flex gap-3 text-sm leading-5 text-slate-700">
          <input
            type="checkbox"
            name="consentPersonalData"
            checked={consent}
            onChange={(event) => {
              setConsent(event.target.checked);
              clearFieldError("consentPersonalData");
            }}
            className="mt-0.5 h-5 w-5 shrink-0 accent-amber-500"
            required
            aria-invalid={Boolean(fieldErrors.consentPersonalData)}
            aria-describedby={fieldErrors.consentPersonalData ? consentErrorId : undefined}
          />
          <span>
            {consentText.replace("Согласие на обработку персональных данных.", "")}
            <Link href="/consent" className="font-bold text-blue-700 underline underline-offset-4">
              Согласие на обработку персональных данных
            </Link>
            .
          </span>
        </label>
        {fieldErrors.consentPersonalData ? <p id={consentErrorId} className="error-text">{fieldErrors.consentPersonalData[0]}</p> : null}

        <label className="flex gap-3 text-sm leading-5 text-slate-700">
          <input
            type="checkbox"
            name="privacyAccepted"
            checked={privacy}
            onChange={(event) => {
              setPrivacy(event.target.checked);
              clearFieldError("privacyAccepted");
            }}
            className="mt-0.5 h-5 w-5 shrink-0 accent-amber-500"
            required
            aria-invalid={Boolean(fieldErrors.privacyAccepted)}
            aria-describedby={fieldErrors.privacyAccepted ? privacyErrorId : undefined}
          />
          <span>
            {privacyText.replace("Политикой обработки персональных данных.", "")}
            <Link href="/privacy" className="font-bold text-blue-700 underline underline-offset-4">
              Политикой обработки персональных данных
            </Link>
            .
          </span>
        </label>
        {fieldErrors.privacyAccepted ? <p id={privacyErrorId} className="error-text">{fieldErrors.privacyAccepted[0]}</p> : null}

        <label className="flex gap-3 text-sm leading-5 text-slate-700">
          <input
            type="checkbox"
            name="marketingConsent"
            checked={marketing}
            onChange={(event) => setMarketing(event.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-amber-500"
          />
          <span>{marketingText} Можно не отмечать — заявка всё равно отправится.</span>
        </label>
      </fieldset>

      <button
        type="submit"
        className="button-primary w-full disabled:opacity-50"
        disabled={disabled}
        aria-disabled={disabled}
        aria-describedby={submitHintId}
      >
        {status === "loading" ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : null}
        {status === "loading" ? "Отправляем заявку..." : buttonText}
        {status !== "loading" ? <ArrowRight className="h-5 w-5" aria-hidden="true" /> : null}
      </button>

      <p id={submitHintId} className="form-helper rounded-md bg-slate-50 px-3 py-2">
        Заявка не бронирует время автоматически. Администратор свяжется с вами и подтвердит запись.
      </p>

      {message ? (
        <div
          className={`rounded-md border p-3 text-sm font-semibold leading-5 ${
            status === "success"
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
          role={status === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {status === "success" ? <CheckCircle2 className="mr-2 inline h-5 w-5" aria-hidden="true" /> : null}
          {message}
        </div>
      ) : null}
    </form>
  );
}
