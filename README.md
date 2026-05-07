# Наш Сервис № 1 — лендинг автосервиса и шиномонтажа

Одностраничный лендинг на Next.js 16 для автосервиса и шиномонтажа в Долгопрудном. Основной коммерческий маршрут один: `/`. Дополнительные маршруты: `/privacy`, `/consent`, `/cookies`, `/robots.txt`, `/sitemap.xml`, `/api/lead`, `/api/health`.

## Запуск

```bash
pnpm install
pnpm dev
pnpm build
pnpm start
```

Если `pnpm` не установлен глобально, включите его через Corepack:

```bash
corepack prepare pnpm@10.33.4 --activate
corepack pnpm install
corepack pnpm dev
```

## Переменные окружения

Скопируйте `.env.example` в `.env` и заполните значения:

- `DATABASE_URL` — PostgreSQL на территории РФ, например Yandex Cloud Managed PostgreSQL.
- `SMTP_*` и `LEADS_EMAIL` — уведомления о заявках на почту сервиса.
- `YANDEX_METRIKA_ID` — подключается только после согласия на аналитические cookies.
- `SMARTCAPTCHA_SERVER_KEY` и `NEXT_PUBLIC_SMARTCAPTCHA_SITE_KEY` — Яндекс SmartCaptcha.
- `APP_URL` — публичный URL сайта для sitemap, robots и JSON-LD.
- `LEGAL_OPERATOR_NAME`, `LEGAL_OPERATOR_DETAILS`, `LEGAL_CONTACT_EMAIL` — реквизиты оператора персональных данных для юридических страниц. Перед публикацией их нужно заполнить реальными данными владельца.

Фото из формы автосервиса валидируются, очищаются от EXIF через `sharp` и сохраняются в приватную серверную директорию `.private/uploads`. Для production можно заменить `lib/photo-storage.ts` на приватный бакет в РФ; фото не отправляются вложением в уведомления.

## База данных

```bash
pnpm prisma:migrate
pnpm prisma:generate
```

Проект использует Prisma 7: URL базы вынесен в `prisma.config.ts`, а Prisma Client создаётся через PostgreSQL adapter. Для production применяйте миграции командой:

```bash
pnpm prisma:migrate:deploy
```

Без `DATABASE_URL` команды миграций завершаются ошибкой. Форма на сайте при недоступной БД показывает пользователю сообщение с телефоном сервиса и не имитирует успешную отправку.

Модель `Lead` хранит источник формы, конкретную услугу, нормализованный телефон, версии и время согласий, статус заявки, статус уведомления и служебные события. Уведомления фиксируются в `LeadNotification`: если письмо не отправилось, заявка остаётся в БД, а статус уведомления становится `FAILED` для ручной проверки или будущего retry-механизма.

Для production заранее настройте backup PostgreSQL, срок хранения заявок, регламент удаления/обезличивания по запросу клиента и доступ к БД только для приложения/администратора. Если сайт запускается за reverse proxy, выставляйте `TRUST_PROXY_HEADERS=true` только когда proxy перезаписывает `X-Forwarded-For`/`X-Real-IP`.

## Проверка

```bash
pnpm test
pnpm lint
pnpm prisma:validate
pnpm build
```

Telegram-уведомления намеренно не реализованы, чтобы не передавать персональные данные в мессенджер. При необходимости добавляйте только обезличенный текст вида: `Новая заявка #124 с сайта. Откройте админ-панель`.
