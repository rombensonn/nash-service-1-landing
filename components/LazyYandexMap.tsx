"use client";

import { useState } from "react";

type LazyYandexMapProps = {
  title: string;
  src: string;
  routeUrl: string;
};

export function LazyYandexMap({ title, src, routeUrl }: LazyYandexMapProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        title={title}
        src={src}
        className="h-[420px] w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div className="flex h-[420px] flex-col items-center justify-center gap-4 bg-slate-100 p-6 text-center">
      <div>
        <p className="text-lg font-extrabold text-slate-950">Карта загружается по запросу</p>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
          Чтобы первый экран открывался быстрее, интерактивную карту подключаем только когда она нужна.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" className="button-dark" onClick={() => setLoaded(true)}>
          Показать карту
        </button>
        <a
          href={routeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="button-ghost"
          data-analytics-goal="open_route_map"
        >
          Построить маршрут
        </a>
      </div>
    </div>
  );
}
