"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { href } from "@/lib/paths";
import { site } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { CartButton } from "@/components/shop/CartButton";

export function Navbar({ locale, nav }: { locale: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { path: "/shop", label: nav.shop },
    { path: "/services", label: nav.services },
    { path: "/branches", label: nav.branches },
    { path: "/about", label: nav.about },
    { path: "/contact", label: nav.contact },
  ];

  const isActive = (path: string) => pathname.startsWith(href(locale, path));

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href={href(locale)} aria-label={site.name}>
          <Logo name={site.name} priority />
        </Link>

        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.path}>
                <Link
                  href={href(locale, l.path)}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition hover:text-brand-600 ${
                    isActive(l.path) ? "text-brand-600" : "text-ink/80"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <div className="hidden sm:block">
            <LocaleSwitcher locale={locale} label={nav.language} />
          </div>
          <CartButton label={nav.cart} />
          <Link href={href(locale, "/booking")} className={buttonClass("primary", "sm", "hidden sm:inline-flex")}>
            {nav.book}
          </Link>
          <button
            type="button"
            className="rounded-full p-2 text-ink hover:bg-sand lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.close : nav.menu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-cream lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.path}
                href={href(locale, l.path)}
                className={`rounded-xl px-3 py-3 text-base font-medium hover:bg-sand ${
                  isActive(l.path) ? "text-brand-600" : "text-ink"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-4">
              <LocaleSwitcher locale={locale} label={nav.language} />
              <Link href={href(locale, "/booking")} className={buttonClass("primary", "md")}>
                {nav.book}
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
