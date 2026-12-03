import type { Locale } from "@/i18n/config";

const intlLocale: Record<Locale, string> = { en: "en-BN", ms: "ms-BN" };

export function formatPrice(amount: number, locale: Locale): string {
  // "B$" is the common local notation and avoids confusion with USD.
  const n = new Intl.NumberFormat(intlLocale[locale], {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `B$${n}`;
}

export function formatDate(isoDate: string, locale: Locale): string {
  // isoDate is "YYYY-MM-DD"; parse as local date (no TZ shift)
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat(intlLocale[locale], {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

export function formatTime(hhmm: string, locale: Locale): string {
  const [h, m] = hhmm.split(":").map(Number);
  return new Intl.DateTimeFormat(intlLocale[locale], {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(2000, 0, 1, h, m));
}
