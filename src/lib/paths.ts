import type { Locale } from "@/i18n/config";

/** Prefix an internal path with the active locale: href("ms", "/shop") → "/ms/shop". */
export function href(locale: Locale, path = "/"): string {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Swap the locale segment of a pathname. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const parts = pathname.split("/");
  parts[1] = to;
  return parts.join("/") || `/${to}`;
}

/** canonical + hreflang alternates for a locale-relative path, e.g. alternatesFor("ms", "/shop"). */
export function alternatesFor(locale: Locale, path = "/") {
  return {
    canonical: href(locale, path),
    languages: {
      en: href("en", path),
      ms: href("ms", path),
      "x-default": href("en", path),
    },
  };
}
