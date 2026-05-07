"use client";

import { useEffect } from "react";

type AnalyticsProps = {
  counterId?: string;
};

function getConsent(): string | null {
  if (typeof document === "undefined") {
    return null;
  }

  return (
    document.cookie
      .split(";")
      .map((item) => item.trim())
      .find((item) => item.startsWith("ns1_cookie_consent="))
      ?.split("=")[1] || null
  );
}

export function Analytics({ counterId }: AnalyticsProps) {
  useEffect(() => {
    const id = Number(counterId);
    if (!id || window.__YANDEX_METRIKA_ID__) {
      return;
    }

    const load = () => {
      const consent = getConsent();
      if (consent !== "analytics" && consent !== "all") {
        return;
      }

      window.__YANDEX_METRIKA_ID__ = id;
      const metrikaStub = ((...args: unknown[]) => {
        (metrikaStub.a = metrikaStub.a || []).push(args);
      }) as YaMetrika;
      window.ym = window.ym || metrikaStub;
      window.ym.l = Date.now();

      if (!document.querySelector('script[data-metrika="true"]')) {
        const script = document.createElement("script");
        script.async = true;
        script.src = "https://mc.yandex.ru/metrika/tag.js";
        script.dataset.metrika = "true";
        document.head.appendChild(script);
      }

      window.ym(id, "init", {
        clickmap: true,
        trackLinks: true,
        accurateTrackBounce: true,
        webvisor: false
      });
    };

    load();
    window.addEventListener("ns1-cookie-consent", load);
    return () => window.removeEventListener("ns1-cookie-consent", load);
  }, [counterId]);

  return null;
}
