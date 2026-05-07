"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    smartCaptcha?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
        }
      ) => number;
      reset: (widgetId: number) => void;
    };
  }
}

type SmartCaptchaProps = {
  siteKey?: string;
  active?: boolean;
};

export function SmartCaptcha({ siteKey, active = false }: SmartCaptchaProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [token, setToken] = useState("");

  useEffect(() => {
    if (!active || !siteKey || !containerRef.current) {
      return;
    }

    const render = () => {
      if (!window.smartCaptcha || !containerRef.current || containerRef.current.dataset.rendered) {
        return;
      }

      window.smartCaptcha.render(containerRef.current, {
        sitekey: siteKey,
        callback: setToken
      });
      containerRef.current.dataset.rendered = "true";
    };

    if (!document.querySelector('script[data-smartcaptcha="true"]')) {
      const script = document.createElement("script");
      script.src = "https://smartcaptcha.yandexcloud.net/captcha.js";
      script.async = true;
      script.defer = true;
      script.dataset.smartcaptcha = "true";
      script.onload = render;
      document.head.appendChild(script);
    } else {
      render();
    }
  }, [active, siteKey]);

  if (!siteKey || !active) {
    return null;
  }

  return (
    <div className="space-y-2">
      <div ref={containerRef} className="min-h-[88px]" aria-label="Проверка SmartCaptcha" />
      <input type="hidden" name="smart-token" value={token} />
    </div>
  );
}
