import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Store } from "lucide-react";
import { isLocale, locales, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { commerce } from "@/lib/commerce";
import { alternatesFor, href } from "@/lib/paths";
import { products } from "@/data/products";
import { site } from "@/data/site";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { ProductCard } from "@/components/shop/ProductCard";
import { Container, Badge } from "@/components/ui/primitives";

type Params = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = commerce.getProduct(slug);
  if (!product || !isLocale(locale)) return {};
  return {
    title: t(product.name, locale),
    description: t(product.description, locale),
    alternates: alternatesFor(locale, `/shop/${slug}`),
  };
}

export default async function ProductPage({ params }: Params) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const product = commerce.getProduct(slug);
  if (!product) notFound();
  const dict = getDictionary(locale);
  const category = commerce.getCategories().find((c) => c.id === product.category);
  const related = commerce
    .getProducts({ category: product.category })
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: t(product.name, locale),
    description: t(product.description, locale),
    category: category ? t(category.name, locale) : undefined,
    offers: {
      "@type": "Offer",
      priceCurrency: site.currency,
      ...(product.priceBND != null ? { price: product.priceBND } : {}),
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <Container className="pt-8 sm:pt-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href={href(locale, "/shop")} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> {dict.shop.back}
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand md:sticky md:top-24 md:self-start">
          <Image
            src={product.images[0]}
            alt={t(product.name, locale)}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col">
          {category && (
            <Link
              href={`${href(locale, "/shop")}?category=${category.id}`}
              className="text-sm font-semibold text-brand-600 hover:underline"
            >
              {t(category.name, locale)}
            </Link>
          )}
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{t(product.name, locale)}</h1>
          {!product.inStock && (
            <div className="mt-3">
              <Badge tone="muted">{dict.shop.outOfStock}</Badge>
            </div>
          )}
          <p className="mt-5 text-lg leading-relaxed text-muted">{t(product.description, locale)}</p>
          <div className="mt-8">
            <AddToCartButton product={product} locale={locale} dict={dict.shop} />
          </div>
          <p className="mt-8 flex items-start gap-3 rounded-2xl bg-sand/70 p-4 text-sm text-muted">
            <Store className="h-5 w-5 shrink-0 text-ink" /> {dict.cart.note}
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="text-2xl font-bold">{dict.shop.related}</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} locale={locale} dict={dict.shop} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
