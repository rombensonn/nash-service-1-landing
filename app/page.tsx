import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  CreditCard,
  Gauge,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench
} from "lucide-react";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { FAQAccordion, type FAQItem } from "@/components/FAQAccordion";
import { LazyYandexMap } from "@/components/LazyYandexMap";
import { LeadForm } from "@/components/LeadForm";
import { MobileMenu } from "@/components/MobileMenu";
import { MotionArticle, MotionDiv } from "@/components/Motion";
import { PriceTabs } from "@/components/PriceTabs";
import { business, legalOperator, SITE_URL } from "@/lib/constants";

const tireServices = [
  ["Сезонная переобувка", "Подберём время заранее, чтобы переобуть машину без лишнего ожидания в сезон."],
  ["Балансировка колёс", "Проверим колёса, если бьёт руль, есть вибрация или машину ведёт на скорости."],
  ["Ремонт проколов", "Осмотрим повреждение и скажем, можно ли безопасно восстановить колесо."],
  ["Хранение шин и колёс", "Уточните сезонное хранение, если дома или в гараже нет места для комплекта."],
  ["Ремонт и правка дисков", "Поможем с дисками после ям, ударов и сезонной эксплуатации."],
  ["Порошковая покраска", "Обновим внешний вид дисков, если состояние позволяет выполнить работу аккуратно."],
  ["Алмазная проточка", "Подойдёт, когда нужно вернуть дискам более свежий вид без лишнего пафоса."]
];

const autoServices = [
  ["Диагностика ходовой", "Проверим подвеску, если появился стук, скрип, люфт или непонятная вибрация."],
  ["Замена масла ДВС", "Заменим масло и фильтр, а по просьбе клиента посмотрим базовое состояние ходовой."],
  ["Тормозная система", "Проверим колодки, диски, суппорты и объясним, что требует внимания."],
  ["Подвеска и амортизаторы", "Разберёмся с раскачкой, стуками и поведением машины на дороге."],
  ["Ремонт выхлопной системы", "Посмотрим шум, прогары и повреждения элементов выхлопа."],
  ["Автоэлектрика и фары", "Поможем со светом, фарами и понятными электрическими неисправностями."],
  ["Ремонт дисков", "Если проблема на стыке колёс и сервиса, не придётся искать второе место."],
  ["Кузовные и малярные работы", "Можно обсудить кузовной и малярный ремонт при обращении в сервис."]
];

const scenarios = [
  ["Пора переобуться", "В сезон лучше выбрать дату и время заранее. Так проще не подстраивать весь день под шиномонтаж.", "Записаться на шиномонтаж", "#tire-form"],
  ["Спускает колесо или поймали саморез", "Осмотрим место повреждения и предложим вариант ремонта, если колесо можно восстановить безопасно.", "Записаться на ремонт прокола", "#tire-form"],
  ["Бьёт руль или есть вибрация", "Начнём с балансировки колёс и состояния дисков. Если причина не в колёсах, подскажем, куда смотреть дальше.", "Записаться на проверку", "#tire-form"],
  ["Стук или скрип в подвеске", "Проверим ходовую и объясним простым языком, что обнаружено и какие работы можно планировать.", "Записаться на диагностику", "#service-form"],
  ["Нужно заменить масло", "Заменим масло ДВС и фильтр, а при необходимости подскажем по базовому осмотру ходовой.", "Записаться на замену масла", "#service-form"],
  ["Машина хуже тормозит", "Посмотрим колодки, диски, суппорты и согласуем работы до начала ремонта тормозной системы.", "Проверить тормоза", "#service-form"],
  ["Нужно привести диски в порядок", "Уточним ремонт дисков, правку, порошковую покраску или алмазную проточку дисков.", "Уточнить работы с дисками", "#tire-form"],
  ["Негде хранить шины", "Можно обсудить хранение шин Долгопрудный: покрышки или колёса в сборе на сезон.", "Уточнить хранение шин", "#tire-form"],
  ["Нужна диагностика перед дальней поездкой", "Проверим ходовую, тормоза и колёса, чтобы понимать, с чем лучше разобраться до дороги.", "Записаться на осмотр", "#service-form"],
  ["Нужен сервис рядом с домом", "Мы на Набережной, 29к1, цокольный этаж: удобно заехать на шиномонтаж или автосервис без поездки через полгорода.", "Построить маршрут", "#contacts"]
];

const whyUs = [
  ["Стоимость обсуждают до работ", "Сначала осмотр и понятное согласование, потом ремонт или обслуживание."],
  ["Можно записаться заранее", "В сезон и перед поездкой проще выбрать удобное время, а не ждать на месте."],
  ["Объясняют простым языком", "Расскажут, что стоит сделать сейчас, а что можно спокойно отложить."],
  ["Шиномонтаж и автосервис в одном месте", "Колёса, тормоза, масло, ходовая и диски решаются в одном сервисе."],
  ["Есть факты доверия", "Рейтинг 5.0, 158 оценок, 109 отзывов и отметка Хорошее место 2026."],
  ["Работают ежедневно", "График 09:50–20:10 удобен, если нужно заехать после дел."],
  ["Комфорт на месте", "Есть парковка, Wi-Fi и туалет — мелочи, которые важны при ожидании."],
  ["Доступный вход и оплата", "Указаны пандус, доступное помещение и разные способы оплаты."]
];

const reviews = [
  ["Быстро и по записи", "Клиенты отмечают, что удобно приехать в согласованное время и не строить весь день вокруг ожидания."],
  ["Объясняют простым языком", "В пересказах отзывов часто звучит, что мастера спокойно объясняют, что нашли и зачем нужна работа."],
  ["Не навязывают лишнее", "Люди ценят, когда им показывают реальную причину проблемы и согласуют дальнейшие шаги."],
  ["Помогают с запчастями", "Для ремонта удобно, когда сервис подсказывает по деталям и сопровождает процесс."],
  ["Качественный шиномонтаж", "На сезонную переобувку и балансировку многие возвращаются несколько сезонов подряд."],
  ["Возвращаются несколько сезонов подряд", "Это особенно заметно по шиномонтажу: когда всё прошло спокойно, в следующий сезон ехать проще."],
  ["Адекватно обсуждают цены", "Стоимость работ проговаривают до начала, а не ставят перед фактом в конце."],
  ["Внимательное отношение", "В отзывах повторяется спокойная коммуникация и аккуратность с автомобилем."],
  ["Удобно рядом с домом", "Для жителей Долгопрудного важны адрес на Набережной улице и ежедневный график."],
  ["Помогают в нестандартных ситуациях", "Когда проблема неочевидная, начинают с осмотра и объясняют, какой следующий шаг разумен."]
];

const quickChoices = [
  {
    title: "Шиномонтаж: колёса, проколы, хранение",
    text: "Переобувка, балансировка колёс, ремонт проколов, хранение шин, правка и ремонт дисков.",
    cta: "Записаться на шиномонтаж",
    href: "#tire-form",
    popular: true
  },
  {
    title: "Автосервис: ходовая, масло, тормоза",
    text: "Диагностика ходовой, замена масла, ремонт тормозной системы, подвеска, выхлоп, электрика и базовое ТО.",
    cta: "Записаться в автосервис",
    href: "#service-form"
  }
];

const heroBadges = [
  `Рейтинг ${business.rating} на Яндекс Картах`,
  `${business.ratingCount} оценок`,
  `${business.reviewCount} отзывов`,
  business.award,
  "Ежедневно 09:50–20:10",
  "Предварительная запись",
  "Набережная ул., 29к1"
];

const yandexMapSrc =
  "https://yandex.ru/map-widget/v1/?text=%D0%9D%D0%B0%D1%88%20%D0%A1%D0%B5%D1%80%D0%B2%D0%B8%D1%81%20%E2%84%96%201%20%D0%94%D0%BE%D0%BB%D0%B3%D0%BE%D0%BF%D1%80%D1%83%D0%B4%D0%BD%D1%8B%D0%B9%20%D0%9D%D0%B0%D0%B1%D0%B5%D1%80%D0%B5%D0%B6%D0%BD%D0%B0%D1%8F%2029%D0%BA1&z=16";

const bookingSteps = [
  ["Оставляете заявку или звоните", "Выберите направление: шиномонтаж, автосервис, диагностика, масло, тормоза или диски."],
  ["Администратор уточняет задачу", "Спросим, что случилось, какая услуга нужна и есть ли удобное время."],
  ["Подбираем время", "Запись подтверждается администратором, а не бронируется автоматически на сайте."],
  ["Машину осматривают", "Если нужна диагностика, мастер сначала проверяет автомобиль и объясняет, что обнаружено."],
  ["Согласуем стоимость и работы", "Объём работ и итоговая стоимость обсуждаются до начала ремонта или обслуживания."],
  ["Выполняем согласованные работы", "Делаем только то, что согласовано: шиномонтаж, ТО, диагностику или ремонт."],
  ["Вы забираете автомобиль", "Оплатить можно наличными, безналично, переводом или онлайн."]
];

const autoCards = [
  ["Диагностика ходовой", "Ищем источник стука, скрипа, люфта или вибрации."],
  ["Замена масла и фильтра", "Поменяем масло ДВС и масляный фильтр, по просьбе клиента посмотрим ходовую."],
  ["Тормозная система", "Проверим колодки, диски, суппорты и согласуем ремонт тормозной системы."],
  ["Суппорты и направляющие", "Обслужим направляющие, если есть закисание, шум или неравномерный износ."],
  ["Подвеска и амортизаторы", "Разберёмся со стуками, раскачкой и поведением машины на дороге."],
  ["Выхлопная система", "Посмотрим шум, прогары и повреждения элементов выхлопа."],
  ["Автоэлектрика и фары", "Поможем со светом, фарами и понятными электрическими неисправностями."],
  ["Ремонт дисков", "Подскажем по ремонту дисков, если проблема связана с колесом или ударом."],
  ["Кузовные и малярные работы", "Можно обсудить кузовной и малярный ремонт при обращении в сервис."],
  ["Базовое ТО", "Регулярное обслуживание без лишних обещаний: сначала задача, потом согласование."]
];

const brands = [
  "Toyota",
  "Kia",
  "Hyundai",
  "Nissan",
  "Renault",
  "Mitsubishi",
  "Volkswagen",
  "Audi",
  "BMW",
  "Mercedes-Benz",
  "Ford",
  "Chevrolet",
  "Volvo",
  "Lexus",
  "ŠKODA",
  "Peugeot",
  "Opel",
  "Honda",
  "Geely",
  "Haval",
  "Chery",
  "ВАЗ",
  "Москвич"
];

const faqItems: FAQItem[] = [
  {
    question: "Можно ли записаться на шиномонтаж на конкретное время?",
    answer: "Да. Оставьте заявку или позвоните, администратор уточнит задачу и предложит удобное время. В сезон шиномонтажа лучше записываться заранее."
  },
  {
    question: "Нужно ли записываться заранее в сезон?",
    answer: "Лучше да. Так проще выбрать дату и время для сезонной переобувки, балансировки колёс или ремонта прокола и не планировать день вокруг ожидания."
  },
  {
    question: "Делаете ли вы хранение шин?",
    answer: "Да, можно уточнить хранение шин и колёс в сборе. Это удобно, если дома, на балконе или в гараже нет места для комплекта."
  },
  {
    question: "Можно ли приехать на диагностику ходовой?",
    answer:
      "Да. Диагностика ходовой помогает найти источники стука, скрипа, шума или вибрации. После осмотра мастер объясняет, что обнаружено и какие работы можно планировать."
  },
  {
    question: "Сколько стоит диагностика ходовой?",
    answer: "Ориентировочная цена диагностики ходовой — от 1000 ₽. Итог зависит от автомобиля и задачи, но стоимость работ согласуется до начала ремонта."
  },
  {
    question: "Сколько стоит замена масла?",
    answer:
      "Замена масла ДВС с масляным фильтром и осмотром ходовой указана от 2000 ₽. Точная сумма зависит от автомобиля, расходников и согласуется заранее."
  },
  {
    question: "Сколько стоит замена колодок?",
    answer: "Замена дисковых колодок указана от 2500 ₽ за ось. Если нужны диски, барабаны или электроручник, стоимость уточняется отдельно до начала работ."
  },
  {
    question: "Делаете ли ремонт тормозной системы?",
    answer: "Да. Выполняется замена колодок и тормозных дисков, обслуживание суппортов и направляющих. Сначала проверяем состояние, потом согласуем объём работ."
  },
  {
    question: "Делаете ли ремонт проколов?",
    answer: "Да, можно обратиться с проколом или колесом, которое спускает. Сначала осмотрим повреждение и скажем, можно ли безопасно восстановить колесо."
  },
  {
    question: "Делаете ли балансировку колёс?",
    answer: "Да. Балансировка колёс особенно актуальна, если бьёт руль, есть вибрация на скорости или после сезонной переобувки хочется проверить комплект."
  },
  {
    question: "Работаете ли с дисками?",
    answer: "Да, доступны ремонт дисков, правка/прокатка, порошковая покраска и алмазная проточка дисков. Возможность работ зависит от состояния диска."
  },
  {
    question: "Где находится сервис?",
    answer: "Мы находимся в Долгопрудном: Набережная ул., 29, корп. 1, цокольный этаж. Это удобно, если нужен автосервис рядом или шиномонтаж на Набережной улице."
  },
  {
    question: "Какой график работы?",
    answer: "Сервис работает ежедневно с 09:50 до 20:10. Перед визитом лучше позвонить или оставить заявку, чтобы администратор подтвердил время записи."
  },
  {
    question: "Можно ли оплатить безналично?",
    answer: "Да. Доступны наличные, безналичная оплата, банковский перевод и онлайн-оплата."
  },
  {
    question: "Заявка с сайта сразу подтверждает запись?",
    answer: "Нет. Заявка не бронирует время автоматически. После отправки администратор связывается с вами, уточняет задачу и подтверждает запись."
  },
  {
    question: "С какими марками авто работаете?",
    answer: "Работаем с популярными легковыми авто: европейскими, японскими, корейскими, китайскими и отечественными марками. Если не уверены по своей модели, лучше позвонить и уточнить."
  }
];

function PopularBadge() {
  return (
    <span className="inline-flex min-h-8 items-center rounded-full border border-amber-300 bg-amber-100 px-3 text-xs font-extrabold uppercase text-slate-950">
      Популярное
    </span>
  );
}

function JsonLd() {
  const services = [
    "Шиномонтаж",
    "Балансировка колёс",
    "Хранение шин",
    "Диагностика ходовой",
    "Замена масла",
    "Ремонт тормозной системы",
    "Ремонт дисков",
    "Ремонт выхлопной системы"
  ];

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "AutoRepair"],
        "@id": `${SITE_URL}/#business`,
        name: business.name,
        description:
          "Автосервис и шиномонтаж в Долгопрудном с записью на удобное время, понятной оценкой работ и внимательным отношением к автомобилю.",
        url: SITE_URL,
        image: `${SITE_URL}/images/og-service.webp`,
        telephone: business.phonePlain,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Долгопрудный",
          streetAddress: "Набережная ул., 29, корп. 1",
          addressRegion: "Московская область",
          addressCountry: "RU"
        },
        openingHours: "Mo-Su 09:50-20:10",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          ratingCount: "158"
        },
        areaServed: "Долгопрудный",
        paymentAccepted: "Cash, Card, Bank transfer, Online payment",
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service,
            areaServed: "Долгопрудный",
            provider: { "@id": `${SITE_URL}/#business` }
          }
        }))
      },
      ...services.map((service) => ({
        "@type": "Service",
        "@id": `${SITE_URL}/#service-${service.toLowerCase().replaceAll(" ", "-")}`,
        name: service,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: "Долгопрудный"
      })),
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer
          }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Главная",
            item: SITE_URL
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="container-page relative flex min-h-[72px] items-center justify-between gap-5">
          <Link href="/" className="focus-ring flex min-w-0 items-center gap-3 rounded-md" aria-label="Наш Сервис № 1">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-950 text-sm font-extrabold text-amber-300 shadow-[0_12px_28px_rgba(16,24,39,0.18)]">
              №1
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-extrabold text-slate-950">{business.name}</span>
              <span className="hidden whitespace-nowrap text-sm font-semibold text-slate-500 sm:block">Автосервис и шиномонтаж</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 rounded-md border border-slate-200 bg-white/80 px-3 py-2 text-sm font-bold text-slate-700 shadow-[0_10px_24px_rgba(16,24,39,0.05)] min-[1360px]:flex" aria-label="Навигация">
            {[
              ["Услуги", "#services"],
              ["Шиномонтаж", "#tires"],
              ["Автосервис", "#autoservice"],
              ["Цены", "#prices"],
              ["Отзывы", "#reviews"],
              ["Как добраться", "#contacts"]
            ].map(([label, href]) => (
              <Link key={href} href={href} className="focus-ring rounded-md px-1 py-1 transition-colors hover:text-slate-950">
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 min-[1360px]:flex">
            <a
              href={business.phoneHref}
              data-analytics-goal="click_phone_header"
              className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md px-2 font-extrabold text-slate-950"
              aria-label={`Позвонить ${business.phoneDisplay}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
            <Link href="#final" className="button-primary">
              Записаться
            </Link>
            <a href={business.phoneHref} data-analytics-goal="click_phone_header" className="button-dark">
              Позвонить
            </a>
          </div>
          <div className="ml-auto flex items-center gap-2 min-[1360px]:!hidden">
            <div className="hidden items-center gap-2 md:flex">
              <Link href="#final" className="button-primary whitespace-nowrap px-4">
                Записаться
              </Link>
              <a
                href={business.phoneHref}
                data-analytics-goal="click_phone_header"
                className="button-dark whitespace-nowrap px-4"
              >
                Позвонить
              </a>
            </div>
            <MobileMenu />
          </div>
        </div>
      </header>

      <main id="main">
        <section className="relative isolate overflow-hidden bg-slate-950 text-white">
          <Image
            src="/images/hero-service.webp"
            alt="автосервис и шиномонтаж в Долгопрудном"
            fill
            priority
            sizes="100vw"
            className="absolute inset-0 -z-20 object-cover opacity-46"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,24,39,0.98),rgba(16,24,39,0.86),rgba(16,24,39,0.56))]" />

          <div className="container-page grid min-h-[calc(100dvh-72px)] items-center gap-8 py-9 min-[1240px]:grid-cols-[minmax(0,1.08fr)_minmax(420px,0.92fr)] min-[1240px]:gap-12 min-[1240px]:py-14 xl:gap-16">
            <MotionDiv className="hero-copy" y={14}>
              <span className="eyebrow">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Наш Сервис № 1 • Набережная ул., 29к1
              </span>
              <h1 className="mt-5 max-w-5xl text-balance text-3xl font-extrabold leading-tight sm:mt-6 sm:text-5xl lg:text-6xl">
                Автосервис и шиномонтаж в Долгопрудном — Наш Сервис № 1
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-100 sm:mt-5 sm:text-xl sm:leading-8">
                Переобуться, проверить ходовую, заменить масло или разобраться с тормозами можно по записи.
                Мы на Набережной, 29к1: уточним задачу, сориентируем по стоимости и подтвердим время.
              </p>

              <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                {heroBadges.map((badge, index) => (
                  <span key={badge} className={`badge-light ${index >= 4 ? "badge-light-mobile-hidden" : ""}`}>
                    <Star className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    {badge}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap">
                <Link href="#tire-form" className="button-primary min-w-0 px-3">
                  <span className="sm:hidden">Шиномонтаж</span>
                  <span className="hidden sm:inline">Записаться на шиномонтаж</span>
                  <ArrowRight className="hidden h-5 w-5 sm:block" aria-hidden="true" />
                </Link>
                <Link href="#service-form" className="button-secondary min-w-0 px-3">
                  <span className="sm:hidden">Автосервис</span>
                  <span className="hidden sm:inline">Записаться в автосервис</span>
                </Link>
                <a href={business.phoneHref} data-analytics-goal="click_phone_header" className="button-secondary min-w-0 px-3">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span className="sm:hidden">Позвонить</span>
                  <span className="hidden sm:inline">Позвонить в сервис</span>
                </a>
                <a href={business.whatsappService} data-analytics-goal="click_whatsapp" target="_blank" rel="noopener noreferrer" className="button-secondary min-w-0 px-3">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>

              <div className="mt-8 grid gap-3 text-sm font-semibold text-slate-100 sm:grid-cols-3">
                <div className="dark-panel flex items-center gap-2 p-3">
                  <MapPin className="h-5 w-5 text-amber-300" aria-hidden="true" />
                  Набережная ул., 29, корп. 1
                </div>
                <div className="dark-panel flex items-center gap-2 p-3">
                  <CalendarClock className="h-5 w-5 text-amber-300" aria-hidden="true" />
                  Запись на конкретное время
                </div>
                <div className="dark-panel flex items-center gap-2 p-3">
                  <CreditCard className="h-5 w-5 text-amber-300" aria-hidden="true" />
                  Наличные, карта, перевод, онлайн
                </div>
              </div>
            </MotionDiv>

            <MotionDiv className="min-[1240px]:self-center" delay={0.08} y={14}>
              <LeadForm
                variant="hero"
                title="Короткая заявка на запись"
                buttonText="Записаться на удобное время"
                goal="submit_hero_form"
              />
            </MotionDiv>
          </div>
        </section>

        <section id="services" className="section-tight bg-[linear-gradient(180deg,#f6f8fb,#ffffff)]">
          <div className="container-page">
            <div className="section-intro">
              <p className="section-kicker">Быстрый выбор</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Не нужно гадать, куда ехать: выберите, что сейчас важнее
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                Для колёс — шиномонтаж по записи. Для стука, масла, тормозов и диагностики — автосервис на Набережной, 29.
                В обоих случаях администратор уточнит задачу и подтвердит удобное время.
              </p>
            </div>
            <div className="mt-8 auto-grid-2">
              {quickChoices.map((choice, index) => {
                const Icon = index === 0 ? Gauge : Wrench;
                return (
                  <MotionArticle key={choice.title} className="service-card p-5 sm:p-6" delay={index * 0.05}>
                    <span className="icon-tile">
                      <Icon className={`h-6 w-6 ${index === 0 ? "text-amber-600" : "text-blue-700"}`} aria-hidden="true" />
                    </span>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-extrabold text-slate-950">{choice.title}</h3>
                      {choice.popular ? <PopularBadge /> : null}
                    </div>
                    <p className="mt-3 leading-7 text-slate-700">{choice.text}</p>
                    <Link href={choice.href} className="button-dark mt-5">
                      {choice.cta}
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  </MotionArticle>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section bg-slate-50">
          <div className="container-page">
            <div className="section-intro">
              <p className="section-kicker">Что можно сделать у нас</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Шиномонтаж и автосервис в Долгопрудном в одном месте
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                Рядом с домом на Набережной улице: сезонный шиномонтаж, хранение шин, диагностика ходовой,
                замена масла, тормозная система, ремонт ходовой части и диски.
              </p>
            </div>

            <div className="mt-9 auto-grid-2">
              <MotionArticle className="service-card overflow-hidden" delay={0.02}>
                <Image
                  src="/images/tire-service.webp"
                  alt="шиномонтаж в Долгопрудном"
                  width={720}
                  height={420}
                  className="h-56 w-full object-cover"
                />
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="flex items-center gap-3 text-2xl font-extrabold text-slate-950">
                      <Gauge className="h-6 w-6 text-amber-500" aria-hidden="true" />
                      Шиномонтаж
                    </h3>
                    <PopularBadge />
                  </div>
                  <div className="mt-5 grid gap-3">
                    {tireServices.map(([title, text]) => (
                      <div key={title} className="flex gap-3">
                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-green-700" aria-hidden="true" />
                        <p className="text-slate-700">
                          <span className="font-bold text-slate-950">{title}:</span> {text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </MotionArticle>

              <MotionArticle className="service-card overflow-hidden" delay={0.08}>
                <Image
                  src="/images/suspension-diagnostics.webp"
                  alt="диагностика ходовой в автосервисе"
                  width={720}
                  height={420}
                  className="h-56 w-full object-cover"
                />
                <div className="p-5 sm:p-6">
                  <h3 className="flex items-center gap-3 text-2xl font-extrabold text-slate-950">
                    <Wrench className="h-6 w-6 text-blue-700" aria-hidden="true" />
                    Автосервис
                  </h3>
                  <div className="mt-5 grid gap-3">
                    {autoServices.map(([title, text]) => (
                      <div key={title} className="flex gap-3">
                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-green-700" aria-hidden="true" />
                        <p className="text-slate-700">
                          <span className="font-bold text-slate-950">{title}:</span> {text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </MotionArticle>
            </div>
          </div>
        </section>

        <section className="section-tight bg-[linear-gradient(180deg,#eef3f8,#f6f8fb)]">
          <div className="container-page">
            <div className="section-intro">
              <p className="section-kicker">Сценарии клиентов</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold text-slate-950 sm:text-4xl">
                С чем чаще всего приезжают
              </h2>
            </div>
            <div className="mt-8 auto-grid-3">
              {scenarios.map(([title, text, cta, href], index) => (
                <MotionArticle key={title} className="service-card p-5" delay={index * 0.025}>
                  <h3 className="text-lg font-extrabold text-slate-950">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-700">{text}</p>
                  <Link href={href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-extrabold text-blue-700 underline underline-offset-4">
                    {cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </MotionArticle>
              ))}
            </div>
          </div>
        </section>

        <section id="tires" className="section bg-white">
          <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start xl:gap-14">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="section-kicker">Шиномонтаж Долгопрудный</p>
                <PopularBadge />
              </div>
              <h2 className="mt-3 text-balance text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Шиномонтаж в Долгопрудном по записи
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                Сезонная переобувка, балансировка колёс, ремонт проколов, хранение шин и работы с дисками — в одном месте.
                Если нужен шиномонтаж на Набережной улице, можно заранее выбрать время и спокойно спланировать день.
              </p>
              <div className="info-panel mt-6 p-5">
                <p className="font-extrabold text-slate-950">В сезон лучше выбрать время заранее</p>
                <p className="mt-2 leading-7 text-slate-700">
                  Оставьте заявку или позвоните — администратор подберёт окно и подтвердит запись. Это помогает не стоять в ожидании и не переносить свои дела из-за переобувки.
                </p>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "сезонная замена шин",
                  "балансировка",
                  "проверка износа",
                  "ремонт проколов",
                  "работа с низким профилем, если технически возможно",
                  "хранение шин",
                  "правка/прокатка дисков",
                  "порошковая покраска дисков",
                  "алмазная проточка дисков",
                  "аргоновая сварка/наварка",
                  "утилизация шин"
                ].map((item) => (
                  <div key={item} className="flex gap-2 text-slate-700">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-green-700" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="service-card p-4 shadow-none">
                  <p className="font-extrabold text-slate-950">Хранение шин без лишнего места дома</p>
                  <p className="mt-2 leading-7 text-slate-700">
                    Можно уточнить сезонное хранение покрышек или колёс в сборе.
                  </p>
                </div>
                <div className="service-card p-4 shadow-none">
                  <p className="font-extrabold text-slate-950">Диски: ремонт, правка, покраска</p>
                  <p className="mt-2 leading-7 text-slate-700">
                    По состоянию диска подскажем ремонт, правку, порошковую покраску или алмазную проточку.
                  </p>
                </div>
              </div>
            </div>
            <div id="tire-form" className="scroll-mt-24">
              <LeadForm
                variant="tire"
                title="Записаться на шиномонтаж"
                buttonText="Записаться на шиномонтаж"
                goal="submit_tire_form"
                defaultService="TIRE"
              />
            </div>
          </div>
        </section>

        <section id="autoservice" className="section bg-[linear-gradient(135deg,#101827,#172033_58%,#0f172a)] text-white">
          <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start xl:gap-14">
            <div>
              <p className="text-sm font-extrabold uppercase text-amber-300">Автосервис Набережная 29</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold sm:text-4xl">
                Автосервис в Долгопрудном: ходовая, масло, тормоза и ремонт
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-200">
                Если появился стук, скрип, вибрация, машина хуже тормозит или пора менять масло, начнём с понятного осмотра.
                Для ремонта важен порядок: сначала диагностика и согласование, потом работы.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {autoCards.map(([title, text]) => (
                  <div key={title} className="dark-panel p-4">
                    <p className="font-bold text-white">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-lg border border-amber-300/35 bg-amber-300/12 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                <p className="font-extrabold text-amber-50">Сначала осмотр и согласование, потом работы</p>
                <p className="mt-2 leading-7 text-amber-50">
                  Мастер проверяет автомобиль, объясняет, что обнаружено, и согласует стоимость до начала ремонта.
                </p>
              </div>
            </div>
            <div id="service-form" className="scroll-mt-24">
              <LeadForm
                variant="service"
                title="Записаться на диагностику или ремонт"
                buttonText="Записаться на диагностику"
                goal="submit_service_form"
                defaultService="DIAGNOSTICS"
              />
            </div>
          </div>
        </section>

        <section id="prices" className="section bg-[linear-gradient(180deg,#ffffff,#f6f8fb)]">
          <div className="container-page">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start xl:gap-12">
              <div>
                <p className="section-kicker">Цены</p>
                <h2 className="mt-3 text-balance text-3xl font-extrabold text-slate-950 sm:text-4xl">
                  Ориентировочные цены на популярные работы
                </h2>
                <p className="mt-4 text-lg leading-8 text-slate-700">
                  Цены помогают заранее понять порядок суммы и спокойно решить, с чего начать. По телефону можно сориентироваться по типовым работам,
                  а финальная стоимость зависит от автомобиля, состояния узлов и сложности.
                </p>
                <div className="mt-5 grid gap-2 text-sm font-bold text-slate-700">
                  {[
                    "Ориентируем по стоимости до начала работ",
                    "Финальная цена зависит от автомобиля и состояния узлов",
                    "Работы начинаются после согласования"
                  ].map((item) => (
                    <div key={item} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-700" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <Link href="#final" className="button-dark mt-6">
                  Уточнить стоимость по моей машине
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
              <PriceTabs />
            </div>
          </div>
        </section>

        <section className="section-tight bg-slate-50">
          <div className="container-page">
            <div className="section-intro">
              <p className="section-kicker">Почему выбирают нас</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Почему автовладельцы возвращаются в Наш Сервис № 1
              </h2>
            </div>
            <div className="mt-8 auto-grid-4">
              {whyUs.map(([title, text], index) => (
                <MotionDiv key={title} className="service-card p-4" delay={index * 0.025} hover>
                  <span className="icon-tile min-h-10 min-w-10">
                    <Sparkles className="h-5 w-5 text-amber-600" aria-hidden="true" />
                  </span>
                  <p className="mt-3 font-bold leading-6 text-slate-900">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                </MotionDiv>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="section bg-white">
          <div className="container-page">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] xl:gap-10">
              <div>
                <p className="section-kicker">Отзывы</p>
                <h2 className="mt-3 text-balance text-3xl font-extrabold text-slate-950 sm:text-4xl">
                  Что отмечают клиенты в отзывах
                </h2>
                <div className="info-panel mt-6 p-5">
                  <p className="text-4xl font-extrabold tabular-nums text-slate-950">{business.rating}</p>
                  <p className="mt-1 font-bold text-slate-800">
                    Рейтинг 5.0, 158 оценок и 109 отзывов на Яндекс Картах
                  </p>
                  <div className="mt-4 flex flex-col gap-3">
                    <a
                      href={business.yandexReviewsUrl}
                      data-analytics-goal="open_route_map"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button-ghost"
                    >
                      Посмотреть отзывы на Яндекс Картах
                    </a>
                    <Link href="#final" className="button-dark">
                      Записаться на удобное время
                    </Link>
                  </div>
                </div>
              </div>

              <div className="auto-grid-2">
                {reviews.map(([title, text], index) => (
                  <MotionArticle key={title} className="review-card p-5" delay={index * 0.025}>
                    <div className="flex gap-1 text-amber-500" aria-label="Оценка 5 из 5">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <h3 className="mt-4 font-extrabold text-slate-950">{title}</h3>
                    <p className="mt-2 leading-7 text-slate-700">{text}</p>
                  </MotionArticle>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-tight bg-[linear-gradient(135deg,#101827,#172033_58%,#0f172a)] text-white">
          <div className="container-page">
            <p className="text-sm font-extrabold uppercase text-amber-300">Как проходит запись</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold sm:text-4xl">
              От заявки до выдачи автомобиля — спокойно и понятно
            </h2>
            <div className="mt-8 auto-grid-3">
              {bookingSteps.map(([title, text], index) => (
                <MotionDiv key={title} className="dark-panel p-5" delay={index * 0.035} hover>
                  <p className="text-sm font-extrabold text-amber-300">Шаг {index + 1}</p>
                  <h3 className="mt-3 font-extrabold leading-7 text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                </MotionDiv>
              ))}
              <MotionDiv
                className="flex h-full min-h-[156px] items-center rounded-lg border border-amber-300/40 bg-[linear-gradient(135deg,rgba(244,196,48,0.16),rgba(255,255,255,0.06))] p-5 text-amber-50 shadow-[0_24px_60px_rgba(0,0,0,0.22)]"
                delay={0.12}
                hover
                y={10}
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-amber-300 text-slate-950">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-lg font-extrabold leading-7">
                    Для ремонта: работы начинаются после согласования объёма и стоимости.
                  </p>
                </div>
              </MotionDiv>
            </div>
          </div>
        </section>

        <section className="section-tight bg-white">
          <div className="container-page">
            <div className="section-intro">
              <p className="section-kicker">Марки автомобилей</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Работаем с популярными марками легковых авто
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                Китайские, корейские, японские, отечественные, европейские и другие легковые авто.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {brands.map((brand) => (
                <span key={brand} className="badge">
                  {brand}
                </span>
              ))}
              <span className="badge">и другие</span>
            </div>
            <p className="mt-5 text-slate-700">Если не уверены, подойдёт ли ваш автомобиль — позвоните или оставьте заявку.</p>
          </div>
        </section>

        <section id="faq" className="section bg-[linear-gradient(180deg,#eef3f8,#f6f8fb)]">
          <div className="container-page grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:gap-12">
            <div>
              <p className="section-kicker">FAQ</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Частые вопросы про автосервис и шиномонтаж
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                Собрали главное про запись, диагностику ходовой Долгопрудный, ремонт проколов, хранение шин,
                оплату и подтверждение времени.
              </p>
            </div>
            <FAQAccordion items={faqItems} />
          </div>
        </section>

        <section id="contacts" className="section bg-white">
          <div className="container-page">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] xl:gap-12">
              <div>
                <p className="section-kicker">Контакты</p>
                <h2 className="mt-3 text-balance text-3xl font-extrabold text-slate-950 sm:text-4xl">
                  Наш Сервис № 1 на Набережной улице, 29к1
                </h2>
                <p className="mt-4 text-lg leading-8 text-slate-700">
                  Мы на Набережной улице, 29к1, цокольный этаж. Работаем каждый день с 09:50 до 20:10.
                  Перед приездом лучше записаться.
                </p>
                <div className="mt-6 grid gap-4">
                  <div className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <Phone className="mt-1 h-5 w-5 text-amber-500" aria-hidden="true" />
                    <div>
                      <p className="font-extrabold text-slate-950">Телефон</p>
                      <a href={business.phoneHref} data-analytics-goal="click_phone_header" className="text-blue-700 underline underline-offset-4">
                        {business.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <MapPin className="mt-1 h-5 w-5 text-amber-500" aria-hidden="true" />
                    <div>
                      <p className="font-extrabold text-slate-950">Адрес</p>
                      <p className="text-slate-700">{business.address}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <Clock className="mt-1 h-5 w-5 text-amber-500" aria-hidden="true" />
                    <div>
                      <p className="font-extrabold text-slate-950">График</p>
                      <p className="text-slate-700">{business.openingHours}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <a href={business.phoneHref} data-analytics-goal="click_phone_header" className="button-dark w-full min-w-0 px-4 text-center">
                    Позвонить в сервис
                  </a>
                  <a
                    href={business.whatsappService}
                    data-analytics-goal="click_whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-ghost w-full min-w-0 px-4 text-center"
                  >
                    Написать в WhatsApp
                  </a>
                  <a
                    href={business.routeUrl}
                    data-analytics-goal="open_route_map"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-ghost w-full min-w-0 px-4 text-center"
                  >
                    Построить маршрут
                  </a>
                  <Link href="#final" className="button-primary w-full min-w-0 px-4 text-center">
                    Записаться
                  </Link>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["парковка", "туалет", "Wi-Fi", "пандус", "доступный вход", "можно с животными"].map((item) => (
                    <span key={item} className="badge">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex min-h-[530px] flex-col overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-[0_18px_50px_rgba(16,24,39,0.08)]">
                <LazyYandexMap
                  title="Карта: Наш Сервис № 1, Долгопрудный, Набережная ул., 29, корп. 1"
                  src={yandexMapSrc}
                  routeUrl={business.routeUrl}
                />
                <p className="mt-auto p-4 text-center text-sm leading-6 text-slate-600">
                  Набережная ул., 29, корп. 1, цокольный этаж.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="final" className="section bg-[linear-gradient(135deg,#101827,#172033_58%,#0f172a)] text-white">
          <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start xl:gap-14">
            <div>
              <p className="text-sm font-extrabold uppercase text-amber-300">Запись</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold sm:text-4xl">
                Запишитесь на шиномонтаж или автосервис на удобное время
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-200">
                Оставьте телефон — администратор уточнит задачу, предложит время и объяснит, что можно сказать по стоимости до визита.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={business.whatsappService} data-analytics-goal="click_whatsapp" target="_blank" rel="noopener noreferrer" className="button-secondary">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp
                </a>
                <a href={business.phoneHref} data-analytics-goal="click_phone_header" className="button-secondary">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {business.phoneDisplay}
                </a>
              </div>
            </div>
            <LeadForm
              variant="final"
              title="Короткая заявка на запись"
              buttonText="Записаться на удобное время"
              goal="submit_final_form"
            />
          </div>
        </section>
      </main>

      <footer className="bg-[#0c1220] pb-8 text-slate-300">
        <div className="container-page border-t border-white/12 pt-8">
          <div className="auto-grid-3">
            <div>
              <p className="text-lg font-extrabold text-white">{business.name}</p>
              <p className="mt-2">Автосервис и шиномонтаж</p>
            </div>
            <div>
              <p>{business.phoneDisplay}</p>
              <p className="mt-2">{business.addressShort}</p>
              <p className="mt-2">{business.openingHours}</p>
              <p className="mt-2 text-sm text-slate-400">{legalOperator.name}</p>
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/privacy" className="underline underline-offset-4">
                Политика обработки персональных данных
              </Link>
              <Link href="/consent" className="underline underline-offset-4">
                Согласие на обработку персональных данных
              </Link>
              <Link href="/cookies" className="underline underline-offset-4">
                Политика cookies
              </Link>
              <div className="pt-1">
                <CookieSettingsButton />
              </div>
            </div>
          </div>
          <p className="mt-7 max-w-4xl text-sm leading-6 text-slate-400">
            Информация на сайте носит справочный характер. Цены указаны ориентировочно и не являются публичной офертой.
            Итоговая стоимость работ согласуется до начала ремонта или обслуживания.
          </p>
        </div>
      </footer>

      <div className="mobile-action-bar fixed inset-x-0 bottom-0 z-[800] w-full overflow-hidden border-t border-slate-200 p-3 shadow-[0_-12px_30px_rgba(15,23,42,0.16)] md:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={business.phoneHref}
            data-analytics-goal="click_phone_mobile"
            aria-label="Позвонить в Наш Сервис № 1"
            className="button-dark min-w-0 overflow-hidden px-2 text-sm"
          >
            Позвонить
          </a>
          <a
            href={business.whatsappService}
            data-analytics-goal="click_whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написать в WhatsApp"
            className="button-ghost min-w-0 overflow-hidden px-2 text-sm"
          >
            WhatsApp
          </a>
          <Link
            href="#final"
            aria-label="Записаться на услугу"
            className="button-primary min-w-0 overflow-hidden px-2 text-sm"
          >
            Записаться
          </Link>
        </div>
      </div>
    </>
  );
}
