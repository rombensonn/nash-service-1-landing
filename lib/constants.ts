function normalizeSiteUrl(value: string | undefined): string {
  const fallback = "http://localhost:3000";
  if (!value) {
    return fallback;
  }

  try {
    const url = new URL(value);
    const pathname = url.pathname.replace(/\/$/, "");
    return `${url.origin}${pathname}`;
  } catch {
    return fallback;
  }
}

export const SITE_URL = normalizeSiteUrl(process.env.APP_URL);

export const business = {
  name: "Наш Сервис № 1",
  shortDescription: "Автосервис и шиномонтаж",
  phoneDisplay: "+7 (977) 117-38-85",
  phoneHref: "tel:+79771173885",
  phonePlain: "+7 977 117-38-85",
  address: "Московская область, Долгопрудный, Набережная ул., 29, корп. 1, цокольный этаж",
  addressShort: "Долгопрудный, Набережная ул., 29, корп. 1",
  openingHours: "ежедневно 09:50–20:10",
  rating: "5.0",
  ratingCount: 158,
  reviewCount: 109,
  award: "Хорошее место 2026",
  yandexReviewsUrl: "https://yandex.ru/maps/?text=%D0%9D%D0%B0%D1%88%20%D0%A1%D0%B5%D1%80%D0%B2%D0%B8%D1%81%20%E2%84%96%201%20%D0%94%D0%BE%D0%BB%D0%B3%D0%BE%D0%BF%D1%80%D1%83%D0%B4%D0%BD%D1%8B%D0%B9%20%D0%9D%D0%B0%D0%B1%D0%B5%D1%80%D0%B5%D0%B6%D0%BD%D0%B0%D1%8F%2029%D0%BA1",
  routeUrl: "https://yandex.ru/maps/?rtext=~55.938097,37.513576&rtt=auto",
  whatsappTire: "https://wa.me/79771173885?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%B2%20%D0%9D%D0%B0%D1%88%20%D0%A1%D0%B5%D1%80%D0%B2%D0%B8%D1%81%20%E2%84%96%201.%20%D0%98%D0%BD%D1%82%D0%B5%D1%80%D0%B5%D1%81%D1%83%D0%B5%D1%82%3A%20%D1%88%D0%B8%D0%BD%D0%BE%D0%BC%D0%BE%D0%BD%D1%82%D0%B0%D0%B6",
  whatsappService: "https://wa.me/79771173885?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%B2%20%D0%9D%D0%B0%D1%88%20%D0%A1%D0%B5%D1%80%D0%B2%D0%B8%D1%81%20%E2%84%96%201.%20%D0%98%D0%BD%D1%82%D0%B5%D1%80%D0%B5%D1%81%D1%83%D0%B5%D1%82%3A%20%D0%B0%D0%B2%D1%82%D0%BE%D1%81%D0%B5%D1%80%D0%B2%D0%B8%D1%81"
} as const;

export const versions = {
  consent: process.env.CONSENT_VERSION || "2026-05-06-v1",
  privacy: process.env.PRIVACY_VERSION || "2026-05-06-v1",
  cookies: process.env.COOKIE_POLICY_VERSION || "2026-05-06-v1"
} as const;

const operatorName = process.env.OPERATOR_NAME || process.env.LEGAL_OPERATOR_NAME || "";
const operatorInn = process.env.OPERATOR_INN || "";
const operatorOgrn = process.env.OPERATOR_OGRN || "";
const operatorAddress = process.env.OPERATOR_ADDRESS || "";
const operatorEmail = process.env.OPERATOR_EMAIL || process.env.LEGAL_CONTACT_EMAIL || "";
const legacyOperatorDetails = process.env.OPERATOR_DETAILS || process.env.LEGAL_OPERATOR_DETAILS || "";

export const legalOperator = {
  name: operatorName || "Демо-версия: реквизиты оператора не заполнены",
  inn: operatorInn,
  ogrn: operatorOgrn,
  address: operatorAddress,
  details:
    legacyOperatorDetails ||
    [
      operatorInn ? `ИНН: ${operatorInn}` : null,
      operatorOgrn ? `ОГРН/ОГРНИП: ${operatorOgrn}` : null,
      operatorAddress ? `Адрес: ${operatorAddress}` : null
    ].filter(Boolean).join(". ") ||
    "Демо-версия. Полные реквизиты оператора должны быть указаны владельцем сайта перед публикацией: ИП/ООО, ИНН, ОГРН/ОГРНИП, юридический или почтовый адрес.",
  contactEmail: operatorEmail || "Демо-версия: e-mail оператора не заполнен",
  isConfigured: Boolean(operatorName && operatorInn && operatorOgrn && operatorAddress && operatorEmail)
} as const;

export const serviceTypeLabels = {
  TIRE: "Шиномонтаж",
  AUTO_SERVICE: "Автосервис",
  DIAGNOSTICS: "Диагностика",
  OIL_CHANGE: "Замена масла",
  BRAKES: "Тормоза",
  WHEELS: "Диски",
  BODY_REPAIR: "Кузовные и малярные работы",
  OTHER: "Другое"
} as const;

export const consentText =
  "Даю согласие на обработку моих персональных данных для обработки заявки, обратной связи, консультации и записи на услуги автосервиса или шиномонтажа. Согласие оформлено отдельным документом и доступно по ссылке: Согласие на обработку персональных данных.";

export const privacyText =
  "Подтверждаю, что ознакомлен(а) с Политикой обработки персональных данных.";

export const marketingText =
  "Согласен(на) получать информационные и рекламные сообщения о сезонной записи, акциях и услугах. Это согласие необязательно и может быть отозвано.";
