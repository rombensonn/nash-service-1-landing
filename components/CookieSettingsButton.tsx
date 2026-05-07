"use client";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="button-ghost"
      onClick={() => window.dispatchEvent(new Event("ns1-cookie-settings"))}
    >
      Настроить cookies
    </button>
  );
}
