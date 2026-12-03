import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { products } from "@/data/products";
import { site } from "@/data/site";

const staticPaths = ["/", "/shop", "/services", "/booking", "/branches", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...staticPaths, ...products.map((p) => `/shop/${p.slug}`)];
  const url = (locale: string, path: string) => `${site.url}/${locale}${path === "/" ? "" : path}`;
  const now = new Date();

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: url(locale, path),
      lastModified: now,
      changeFrequency: path.startsWith("/shop") ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path.startsWith("/shop/") ? 0.6 : 0.8,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, url(l, path)])) },
    })),
  );
}
