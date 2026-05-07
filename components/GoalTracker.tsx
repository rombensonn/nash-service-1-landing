"use client";

import { useEffect } from "react";
import { trackGoal } from "@/lib/analytics";

export function GoalTracker() {
  useEffect(() => {
    const clickHandler = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-analytics-goal]") : null;
      const goal = target?.dataset.analyticsGoal;
      if (goal) {
        trackGoal(goal);
      }
    };

    const toggleHandler = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLDetailsElement) || !target.open) {
        return;
      }

      const goal = target.dataset.analyticsGoal;
      if (goal) {
        trackGoal(goal);
      }
    };

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                  return;
                }

                const target = entry.target as HTMLElement;
                const goal = target.dataset.analyticsViewGoal;
                if (goal) {
                  trackGoal(goal);
                }
                observer?.unobserve(target);
              });
            },
            { threshold: 0.35 }
          )
        : null;

    document.querySelectorAll<HTMLElement>("[data-analytics-view-goal]").forEach((element) => {
      observer?.observe(element);
    });

    document.addEventListener("click", clickHandler);
    document.addEventListener("toggle", toggleHandler, true);

    return () => {
      document.removeEventListener("click", clickHandler);
      document.removeEventListener("toggle", toggleHandler, true);
      observer?.disconnect();
    };
  }, []);

  return null;
}
