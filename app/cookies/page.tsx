import type { Metadata } from "next";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { legalOperator, versions } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Политика cookies и аналитики — Наш Сервис № 1",
  description: "Как сайт Наш Сервис № 1 использует необходимые и аналитические cookies."
};

export default function CookiesPage() {
  return (
    <main className="bg-slate-50 py-12">
      <article className="container-page surface p-5 leading-7 text-slate-800 sm:p-8">
        <Link href="/" className="font-bold text-blue-700 underline underline-offset-4">
          На главную
        </Link>
        <h1 className="mt-6 text-3xl font-extrabold text-slate-950">Политика cookies и аналитики</h1>
        <p className="mt-2 text-sm text-slate-500">Версия: {versions.cookies}. Дата публикации: 06.05.2026.</p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">1. Какие cookies используются</h2>
        <p>
          Необходимые cookies нужны для работы сайта, сохранения выбора по cookies и корректной отправки форм. Эти
          cookies не отключаются, потому что без них часть функций сайта может работать некорректно. Основной
          cookie выбора: ns1_cookie_consent, срок хранения — до 12 месяцев или до очистки cookies пользователем.
        </p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">2. Аналитические cookies</h2>
        <p>
          Аналитические cookies используются только после согласия пользователя. Они помогают понять, какие блоки
          сайта полезны, сколько людей нажимают на телефон, маршрут, FAQ и формы. До согласия Яндекс Метрика и
          аналогичные аналитические скрипты не загружаются.
        </p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">3. Какие цели отслеживаются</h2>
        <p>
          click_phone_header, click_phone_mobile, click_whatsapp, click_telegram, submit_hero_form, submit_tire_form,
          submit_service_form, submit_final_form, open_route_map, view_prices, faq_open. В цели не передаются имя,
          телефон, комментарии, госномер или другие персональные данные.
        </p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">4. Как изменить выбор</h2>
        <p>
          Пользователь может очистить cookies в настройках браузера и выбрать вариант заново при следующем посещении
          сайта, открыть настройки cookies на сайте или обратиться к оператору по адресу: {legalOperator.contactEmail}.
        </p>
        <div className="mt-4">
          <CookieSettingsButton />
        </div>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">5. Связанные документы</h2>
        <p>
          Подробнее об обработке данных можно прочитать в{" "}
          <Link href="/privacy" className="font-bold text-blue-700 underline underline-offset-4">
            Политике обработки персональных данных
          </Link>
          .
        </p>
      </article>
    </main>
  );
}
