import { ImageResponse } from "next/og";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.name;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const dict = getDictionary(isLocale(raw) ? raw : defaultLocale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#fffaf3",
          color: "#1c1917",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="96" height="96" viewBox="0 0 40 40">
            <rect width="40" height="40" rx="12" fill="#f26a1b" />
            <path
              d="M10 30V13.5c0-.9 1-1.3 1.7-.7l5 4.4a13 13 0 0 1 6.6 0l5-4.4c.7-.6 1.7-.2 1.7.7V30c0 1.1-.9 2-2 2H12a2 2 0 0 1-2-2Z"
              fill="#fffaf3"
            />
            <circle cx="16" cy="23" r="1.6" fill="#1c1917" />
            <circle cx="24" cy="23" r="1.6" fill="#1c1917" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{dict.hero.title}</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#f26a1b" }}>
            {dict.hero.titleAccent}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#6b5f55" }}>Gadong · Tanjung Bunut · Brunei</div>
      </div>
    ),
    size,
  );
}
