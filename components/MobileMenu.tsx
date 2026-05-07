"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useId, useRef, useState } from "react";

const items = [
  ["Услуги", "#services"],
  ["Шиномонтаж", "#tires"],
  ["Автосервис", "#autoservice"],
  ["Цены", "#prices"],
  ["Отзывы", "#reviews"],
  ["FAQ", "#faq"],
  ["Как добраться", "#contacts"]
];

export function MobileMenu() {
  const menuId = useId().replaceAll(":", "");
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div
      className="min-[1360px]:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          closeMenu();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="focus-ring inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-200 bg-white/95 text-slate-900 shadow-[0_10px_24px_rgba(16,24,39,0.08)]"
        aria-label={open ? "Закрыть меню" : "Открыть меню"}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>

      {open ? (
        <div id={menuId} className="absolute right-0 top-[70px] z-50 w-[min(380px,calc(100vw-32px))] overflow-hidden rounded-lg border border-slate-200 bg-white p-2 shadow-[0_24px_70px_rgba(16,24,39,0.18)]">
          <nav aria-label="Мобильная навигация">
            {items.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="focus-ring block min-h-12 rounded-md px-3 py-3 font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
