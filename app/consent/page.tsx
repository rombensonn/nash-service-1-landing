import type { Metadata } from "next";
import Link from "next/link";
import { business, legalOperator, versions } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Согласие на обработку персональных данных — Наш Сервис № 1",
  description: "Согласие на обработку персональных данных для заявок в автосервис и шиномонтаж Наш Сервис № 1."
};

export default function ConsentPage() {
  return (
    <main className="bg-slate-50 py-12">
      <article className="container-page surface p-5 leading-7 text-slate-800 sm:p-8">
        <Link href="/" className="font-bold text-blue-700 underline underline-offset-4">
          На главную
        </Link>
        <h1 className="mt-6 text-3xl font-extrabold text-slate-950">Согласие на обработку персональных данных</h1>
        <p className="mt-2 text-sm text-slate-500">Версия: {versions.consent}. Дата публикации: 06.05.2026.</p>
        {!legalOperator.isConfigured ? (
          <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-slate-800">
            Демо-версия. Реквизиты оператора подлежат замене перед публикацией сайта и началом обработки заявок.
          </p>
        ) : null}

        <p className="mt-6">
          Нажимая чекбокс согласия в форме на сайте, субъект персональных данных свободно, своей волей и в своём
          интересе даёт согласие оператору {legalOperator.name} на обработку персональных данных.
          ФИО субъекта на этой странице не запрашивается: согласие фиксируется при отправке формы.
        </p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">1. Данные оператора</h2>
        <p>
          Оператор: {legalOperator.name}. {legalOperator.details} Контакт для обращений: {legalOperator.contactEmail}.
          Услуги оказываются в {business.name} по адресу: {business.address}.
        </p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">2. Перечень персональных данных</h2>
        <p>
          Имя, телефон, выбранная услуга, комментарий, марка и модель автомобиля, размер колёс, желаемое время,
          фото автомобиля/колеса/диска, если оно прикреплено, сведения о согласиях, технические данные устройства,
          IP-адрес и user-agent при необходимости подтверждения согласия и защиты сайта.
        </p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">3. Цели обработки</h2>
        <p>
          Обработка заявки, обратная связь, консультация, запись на услуги автосервиса или шиномонтажа, исполнение
          договорённостей, согласование стоимости, подтверждение факта согласия, защита сайта от спама и злоупотреблений.
        </p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">4. Действия с персональными данными</h2>
        <p>
          Сбор, запись, систематизация, накопление, хранение, уточнение, использование, передача лицам,
          обрабатывающим данные по поручению оператора, блокирование, обезличивание, удаление и уничтожение.
        </p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">5. Срок действия согласия</h2>
        <p>
          Согласие действует до достижения целей обработки, истечения сроков хранения или до отзыва согласия
          субъектом персональных данных, если иное не предусмотрено законом.
        </p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">6. Порядок отзыва</h2>
        <p>
          Согласие можно отозвать, направив обращение на {legalOperator.contactEmail} или юридический адрес оператора.
          Отзыв не влияет на законность обработки, выполненной до получения такого отзыва.
        </p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">7. Отдельность согласий</h2>
        <p>
          Это согласие оформляется отдельно от Политики обработки персональных данных и не является согласием на
          получение рекламных или информационных сообщений. Такое согласие, если пользователь его даёт, отмечается
          отдельным необязательным чекбоксом в форме.
        </p>

        <h2 className="mt-8 text-xl font-extrabold text-slate-950">8. Связанные документы</h2>
        <p>
          Перед отправкой формы пользователь может ознакомиться с{" "}
          <Link href="/privacy" className="font-bold text-blue-700 underline underline-offset-4">
            Политикой обработки персональных данных
          </Link>
          .
        </p>
      </article>
    </main>
  );
}
