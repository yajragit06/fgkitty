"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { locales, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/lib/paths";

function Inner({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  return (
    <div role="group" aria-label={label} className="flex rounded-full border border-line bg-white p-0.5 text-xs font-semibold">
      {locales.map((l) => {
        const to = switchLocalePath(pathname, l) + (search ? `?${search}` : "");
        const active = l === locale;
        return (
          <Link
            key={l}
            href={to}
            hrefLang={l}
            aria-current={active ? "true" : undefined}
            onClick={() => {
              document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`;
            }}
            className={`rounded-full px-2.5 py-1 uppercase transition ${
              active ? "bg-ink text-white" : "text-muted hover:text-ink"
            }`}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}

export function LocaleSwitcher(props: { locale: Locale; label: string }) {
  return (
    <Suspense fallback={<div className="h-7 w-20" />}>
      <Inner {...props} />
    </Suspense>
  );
}
