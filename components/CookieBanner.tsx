"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Settings2, X } from "lucide-react";

type Consent = "necessary" | "analytics" | "all";

function setConsent(value: Consent) {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `ns1_cookie_consent=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
  window.dispatchEvent(new Event("ns1-cookie-consent"));
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const openSettings = () => {
      const current = document.cookie
        .split(";")
        .map((item) => item.trim())
        .find((item) => item.startsWith("ns1_cookie_consent="))
        ?.split("=")[1];

      setAnalytics(current === "analytics" || current === "all");
      setCustomize(true);
      setVisible(true);
    };

    window.addEventListener("ns1-cookie-settings", openSettings);
    const timer = window.setTimeout(() => {
      const hasChoice = document.cookie
        .split(";")
        .some((item) => item.trim().startsWith("ns1_cookie_consent="));
      setVisible(!hasChoice);
    }, 0);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("ns1-cookie-settings", openSettings);
    };
  }, []);

  if (!visible) {
    return null;
  }

  const choose = (value: Consent) => {
    setConsent(value);
    setVisible(false);
  };

  return (
    <div
      className="fixed inset-x-0 bottom-[calc(86px+env(safe-area-inset-bottom))] z-[900] border-t border-slate-200 bg-white p-4 shadow-[0_-18px_60px_rgba(15,23,42,0.16)] md:bottom-5 md:left-auto md:right-5 md:max-w-xl md:rounded-lg md:border"
      role="region"
      aria-label="Уведомление о cookies и аналитике"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-bold text-slate-950">Cookies и аналитика</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Мы используем необходимые cookies для работы сайта, а также аналитические cookies
            для улучшения сайта. Аналитика включается только после вашего согласия. Подробнее —
            в{" "}
            <Link href="/cookies" className="font-bold text-blue-700 underline underline-offset-4">
              Политике cookies
            </Link>
            .
          </p>
        </div>
        <button
          type="button"
          className="focus-ring min-h-11 min-w-11 rounded-md border border-slate-200 text-slate-700"
          aria-label="Закрыть баннер cookies"
          onClick={() => choose("necessary")}
        >
          <X className="mx-auto h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {customize ? (
        <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3">
          <label className="flex items-start gap-3 text-sm font-semibold text-slate-800">
            <input
              type="checkbox"
              checked={analytics}
              onChange={(event) => setAnalytics(event.target.checked)}
              className="mt-1 h-5 w-5 accent-amber-500"
            />
            Разрешить аналитические cookies для улучшения сайта
          </label>
        </div>
      ) : null}

      <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-row">
        <button type="button" className="button-primary col-span-2 flex-1 sm:col-span-1" onClick={() => choose("all")}>
          Принять все
        </button>
        <button type="button" className="button-ghost flex-1" onClick={() => choose("necessary")}>
          Только необходимые
        </button>
        {customize ? (
          <button
            type="button"
            className="button-dark flex-1"
            onClick={() => choose(analytics ? "analytics" : "necessary")}
          >
            Сохранить
          </button>
        ) : (
          <button type="button" className="button-ghost flex-1" onClick={() => setCustomize(true)}>
            <Settings2 className="h-4 w-4" aria-hidden="true" />
            Настроить
          </button>
        )}
      </div>
    </div>
  );
}
