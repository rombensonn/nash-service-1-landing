"use client";

declare global {
  type YaMetrika = ((counterId: number, action: string, ...args: unknown[]) => void) & {
    a?: unknown[][];
    l?: number;
  };

  interface Window {
    ym?: YaMetrika;
    __YANDEX_METRIKA_ID__?: number;
  }
}

export function trackGoal(goal: string) {
  if (typeof window === "undefined") {
    return;
  }

  const counterId = window.__YANDEX_METRIKA_ID__;
  if (!counterId || typeof window.ym !== "function") {
    return;
  }

  window.ym(counterId, "reachGoal", goal);
}
