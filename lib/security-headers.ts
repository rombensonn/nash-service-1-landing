type CspOptions = {
  isDevelopment: boolean;
};

export function createContentSecurityPolicy({ isDevelopment }: CspOptions): string {
  const scriptSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(isDevelopment ? ["'unsafe-eval'"] : []),
    "https://mc.yandex.ru",
    "https://smartcaptcha.yandexcloud.net"
  ].join(" ");

  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://mc.yandex.ru https://yandex.ru https://*.maps.yandex.net https://*.tiles.maps.yandex.net",
    "font-src 'self' data:",
    "connect-src 'self' https://mc.yandex.ru https://smartcaptcha.yandexcloud.net",
    "frame-src https://yandex.ru https://yandex.com https://*.yandex.ru https://smartcaptcha.yandexcloud.net",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests"
  ].join("; ");
}
