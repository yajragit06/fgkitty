import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { t } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { href } from "@/lib/paths";
import { site } from "@/data/site";
import { branches } from "@/data/branches";
import { categories } from "@/data/products";
import { Container } from "@/components/ui/primitives";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { waLink } from "@/lib/whatsapp";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.footer;
  return (
    <footer className="mt-24 border-t border-line bg-sand/50">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo name={site.name} className="h-14 w-auto" />
          <p className="mt-4 max-w-xs text-sm text-muted">{f.tagline}</p>
          <div className="mt-5 flex gap-2">
            {[
              { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
              { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
              { href: waLink(site.whatsapp), label: "WhatsApp", Icon: WhatsAppIcon },
            ].map(({ href: h, label, Icon }) => (
              <a
                key={label}
                href={h}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-full bg-white p-2.5 text-ink shadow-sm transition hover:text-brand-600"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold">{f.shop}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`${href(locale, "/shop")}?category=${c.id}`} className="hover:text-brand-600">
                  {t(c.name, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">{f.company}</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {(
              [
                ["/about", dict.nav.about],
                ["/services", dict.nav.services],
                ["/booking", dict.nav.book],
                ["/branches", dict.nav.branches],
                ["/contact", dict.nav.contact],
              ] as const
            ).map(([p, label]) => (
              <li key={p}>
                <Link href={href(locale, p)} className="hover:text-brand-600">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">{f.visit}</h3>
          <ul className="mt-4 space-y-4 text-sm text-muted">
            {branches.map((b) => (
              <li key={b.id}>
                <p className="font-medium text-ink">{b.name}</p>
                <p>{b.address}</p>
                <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">
                  {b.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="py-6 text-center text-xs text-muted">
          © {new Date().getFullYear()} {site.name}. {f.rights}
        </Container>
      </div>
    </footer>
  );
}
