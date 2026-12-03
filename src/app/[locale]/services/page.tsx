import type { Metadata } from "next";
import Link from "next/link";
import { House, Scissors, Stethoscope } from "lucide-react";
import { t } from "@/i18n/config";
import { alternatesFor, href } from "@/lib/paths";
import { formatPrice } from "@/lib/format";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { services } from "@/data/services";
import { buttonClass } from "@/components/ui/button";
import { Container, PageHeader } from "@/components/ui/primitives";
import { Cta } from "@/components/home/sections";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

const icons = { scissors: Scissors, home: House, stethoscope: Stethoscope };

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return { title: dict.services.title, description: dict.services.subtitle, alternates: alternatesFor(locale, "/services") };
}

export default async function ServicesPage({ params }: LocaleParams) {
  const { locale, dict } = await resolveLocale(params);
  return (
    <>
      <PageHeader title={dict.services.title} subtitle={dict.services.subtitle} />
      <Container className="grid gap-6 md:grid-cols-3">
        {services.map((s) => {
          const Icon = icons[s.icon];
          return (
            <article key={s.id} className="flex flex-col rounded-3xl border border-line bg-white p-7">
              <div className="w-fit rounded-2xl bg-brand-100 p-3 text-brand-700">
                <Icon className="h-7 w-7" />
              </div>
              <h2 className="mt-5 text-2xl font-bold">{t(s.name, locale)}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{t(s.description, locale)}</p>
              <p className="mt-5 font-semibold">
                {s.fromPrice != null ? `${dict.services.from} ${formatPrice(s.fromPrice, locale)}` : dict.services.ask}
              </p>
              <Link
                href={href(locale, `/booking?service=${s.id}`)}
                className={buttonClass("whatsapp", "md", "mt-5 w-full")}
              >
                <WhatsAppIcon className="h-4 w-4" /> {dict.services.book}
              </Link>
            </article>
          );
        })}
      </Container>
      <div className="mt-20">
        <Cta locale={locale} dict={dict} />
      </div>
    </>
  );
}
