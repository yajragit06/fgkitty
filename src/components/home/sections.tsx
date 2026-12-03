import Image from "next/image";
import Link from "next/link";
import {
  Bone,
  Clock,
  Heart,
  HeartPulse,
  MapPin,
  Phone,
  Scissors,
  Sparkles,
  Star,
  Sofa,
  Utensils,
} from "lucide-react";
import { t, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { href } from "@/lib/paths";
import { waLink } from "@/lib/whatsapp";
import { site } from "@/data/site";
import { branches } from "@/data/branches";
import { reviews } from "@/data/reviews";
import { buttonClass } from "@/components/ui/button";
import { Container, SectionHead, Badge } from "@/components/ui/primitives";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { HeroIllustration } from "./HeroIllustration";
import { Carousel } from "./Carousel";
import { activeBanners, type Banner } from "@/data/banners";
import { todayISO } from "@/lib/hours";

type P = { locale: Locale; dict: Dictionary };

const slideGrid =
  "grid items-center gap-5 px-1 pt-5 pb-4 md:min-h-[560px] md:grid-cols-2 md:gap-8 md:px-16 md:pt-10 md:pb-8 lg:gap-14 lg:px-20";

/** Slide 1: the original brand hero. */
function HeroSlide({ locale, dict }: P) {
  const h = dict.hero;
  return (
    <div className={slideGrid}>
      <div className="order-2 md:order-1">
        <p className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
          <Heart className="h-4 w-4 fill-current" /> {h.eyebrow}
        </p>
        <h1 className="mt-4 text-3xl leading-[1.05] font-bold sm:mt-5 sm:text-5xl lg:text-6xl">
          {h.title} <span className="text-brand-500">{h.titleAccent}</span>
        </h1>
        <p className="mt-4 max-w-xl text-base text-muted sm:mt-5 sm:text-lg">{h.subtitle}</p>
        <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
          <Link href={href(locale, "/shop")} className={buttonClass("primary", "md", "sm:px-7 sm:py-3.5 sm:text-base")}>
            {h.ctaShop}
          </Link>
          <Link href={href(locale, "/booking?service=grooming")} className={buttonClass("outline", "md", "sm:px-7 sm:py-3.5 sm:text-base")}>
            <Scissors className="h-5 w-5" /> {h.ctaBook}
          </Link>
        </div>
        <dl className="mt-6 flex gap-10 sm:mt-10">
          <div>
            <dt className="text-sm text-muted">{h.stat1}</dt>
            <dd className="font-display text-3xl font-bold">{branches.length}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{h.stat2}</dt>
            <dd className="font-display text-3xl font-bold">
              {site.hours.open}–{site.hours.close}
            </dd>
          </div>
        </dl>
      </div>
      <div className="order-1 md:order-2">
        <HeroIllustration className="mx-auto w-full max-w-[220px] sm:max-w-sm md:max-w-md" />
      </div>
    </div>
  );
}

/** Poster slides from src/data/banners.ts. */
function BannerSlide({ banner, locale }: { banner: Banner; locale: Locale }) {
  return (
    <div className={slideGrid}>
      <div className="order-2 md:order-1">
        <p className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
          <Sparkles className="h-4 w-4" /> {t(banner.eyebrow, locale)}
        </p>
        <h2 className="mt-4 text-3xl leading-[1.05] font-bold sm:mt-5 sm:text-5xl lg:text-6xl">{t(banner.title, locale)}</h2>
        <p className="mt-5 hidden max-w-xl text-lg text-muted sm:block">{t(banner.text, locale)}</p>
        <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
          <Link href={href(locale, banner.cta.href)} className={buttonClass("brand", "md", "sm:px-7 sm:py-3.5 sm:text-base")}>
            {t(banner.cta.label, locale)}
          </Link>
          {banner.cta2 && (
            <Link href={href(locale, banner.cta2.href)} className={buttonClass("outline", "md", "sm:px-7 sm:py-3.5 sm:text-base")}>
              {t(banner.cta2.label, locale)}
            </Link>
          )}
        </div>
      </div>
      <div className="order-1 md:order-2">
        <Link
          href={href(locale, banner.cta.href)}
          className="relative mx-auto block aspect-[4/5] w-full max-w-[230px] overflow-hidden rounded-3xl sm:rounded-[2rem] shadow-xl shadow-brand-200/60 transition hover:-translate-y-1 sm:max-w-xs md:max-w-[400px]"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={banner.image}
            alt={t(banner.imageAlt, locale)}
            fill
            sizes="(min-width: 768px) 400px, 320px"
            className="object-cover"
          />
        </Link>
      </div>
    </div>
  );
}

export function Hero({ locale, dict }: P) {
  const slides = activeBanners(todayISO());
  return (
    <Container>
      <Carousel label={dict.carousel.label} labels={dict.carousel}>
        <HeroSlide locale={locale} dict={dict} />
        {slides.map((b) => (
          <BannerSlide key={b.id} banner={b} locale={locale} />
        ))}
      </Carousel>
    </Container>
  );
}

const featureIcons = [Utensils, Sparkles, Bone, Sofa, HeartPulse, Scissors];

export function Features({ dict }: P) {
  const f = dict.features;
  return (
    <Container className="py-16">
      <SectionHead eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />
      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {f.items.map((item, i) => {
          const Icon = featureIcons[i % featureIcons.length];
          return (
            <div key={item.title} className="flex items-start gap-4">
              <div className="shrink-0 rounded-2xl bg-ink p-3 text-white">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Container>
  );
}

/** Placeholder brand names — replace with brands the shop actually stocks (text or logos). */
const brandNames = ["Brand One", "Brand Two", "Brand Three", "Brand Four", "Brand Five", "Brand Six"];

export function Brands({ dict }: P) {
  return (
    <Container className="py-16">
      <h2 className="text-center font-sans text-lg font-medium text-muted">{dict.brands.title}</h2>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
        {brandNames.map((b) => (
          <li key={b} className="font-display text-2xl font-bold text-ink/30 transition hover:text-ink/70">
            {b}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-xs text-muted/70">{dict.brands.note}</p>
    </Container>
  );
}

export function Reviews({ locale, dict }: P) {
  const r = dict.reviews;
  return (
    <section className="bg-sand/60 py-20">
      <Container>
        <SectionHead eyebrow={r.eyebrow} title={r.title} subtitle={r.subtitle} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((rev, i) => {
            const branch = branches.find((b) => b.id === rev.branchId);
            return (
              <figure key={i} className="flex flex-col rounded-3xl bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-brand-500" aria-label={`${rev.rating} / 5`}>
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className={`h-4 w-4 ${s < rev.rating ? "fill-current" : "opacity-30"}`} />
                    ))}
                  </div>
                  {rev.placeholder && <Badge tone="muted">{r.placeholder}</Badge>}
                </div>
                <blockquote className={`mt-4 flex-1 leading-relaxed ${rev.placeholder ? "text-muted italic" : ""}`}>
                  “{t(rev.text, locale)}”
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold">{rev.author}</span>
                  {branch && <span className="text-muted"> · {branch.name}</span>}
                </figcaption>
              </figure>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <a
            href={branches[1]?.mapsUrl ?? branches[0].mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-brand-600 underline-offset-4 hover:underline"
          >
            {r.readMore} →
          </a>
        </div>
      </Container>
    </section>
  );
}

export function BranchCards({ locale, dict }: P) {
  const b = dict.branchesSection;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {branches.map((br) => (
        <article key={br.id} className="flex flex-col rounded-3xl border border-line bg-white p-6 sm:p-8">
          <p className="text-sm font-semibold text-brand-600">{t(br.area, locale)}</p>
          <h3 className="mt-1 text-2xl font-bold">{br.name}</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted">
            <li className="flex gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-ink" /> {br.address}
            </li>
            <li className="flex gap-3">
              <Phone className="h-5 w-5 shrink-0 text-ink" />
              <a href={`tel:${br.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">
                {br.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="h-5 w-5 shrink-0 text-ink" />
              <span>
                {b.daily}: {site.hours.open}–{site.hours.close}
                <br />
                {b.friday}: {b.fridayBreak} (12:00–14:00)
              </span>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-2 pt-2">
            <a href={br.mapsUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "sm")}>
              <MapPin className="h-4 w-4" /> {b.directions}
            </a>
            <a href={waLink(br.whatsapp)} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "sm")}>
              <WhatsAppIcon className="h-4 w-4" /> {b.whatsapp}
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

export function BranchesPreview(props: P) {
  const b = props.dict.branchesSection;
  return (
    <Container className="py-20">
      <SectionHead eyebrow={b.eyebrow} title={b.title} subtitle={b.subtitle} />
      <div className="mt-12">
        <BranchCards {...props} />
      </div>
    </Container>
  );
}

export function Cta({ dict }: P) {
  const c = dict.cta;
  return (
    <Container className="py-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center text-white sm:px-12 sm:py-20">
        <svg className="absolute -top-10 -left-10 h-48 w-48 text-white/5" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="62" r="18" fill="currentColor" />
          <circle cx="26" cy="38" r="9" fill="currentColor" />
          <circle cx="42" cy="24" r="9" fill="currentColor" />
          <circle cx="60" cy="24" r="9" fill="currentColor" />
          <circle cx="76" cy="38" r="9" fill="currentColor" />
        </svg>
        <h2 className="text-3xl font-bold sm:text-5xl">{c.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">{c.text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg")}>
            <WhatsAppIcon /> {c.whatsapp}
          </a>
          <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className={buttonClass("inverted", "lg")}>
            <InstagramIcon /> {c.instagram}
          </a>
        </div>
      </div>
    </Container>
  );
}
