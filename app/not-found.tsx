import Link from "next/link";
import { business } from "@/lib/constants";

export default function NotFound() {
  return (
    <main className="min-h-dvh bg-slate-50 px-4 py-12">
      <div className="mx-auto flex min-h-[70dvh] max-w-3xl flex-col items-start justify-center">
        <p className="text-sm font-extrabold uppercase text-blue-700">404</p>
        <h1 className="mt-3 text-balance text-3xl font-extrabold text-slate-950 sm:text-5xl">
          Такой страницы нет
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
          Возможно, ссылка устарела или адрес набран с ошибкой. Перейдите на главную страницу, позвоните в сервис или
          напишите в WhatsApp — администратор поможет с записью.
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/" className="button-primary">
            На главную
          </Link>
          <a href={business.phoneHref} className="button-dark">
            Позвонить
          </a>
          <a href={business.whatsappService} target="_blank" rel="noopener noreferrer" className="button-ghost">
            WhatsApp
          </a>
        </div>
        <p className="mt-6 text-sm leading-6 text-slate-600">
          {business.addressShort}. График: {business.openingHours}.
        </p>
      </div>
    </main>
  );
}
